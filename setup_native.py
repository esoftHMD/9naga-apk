import os
import shutil

pkg = "android/app/src/main/java/net/barokaallah/sembilannaga"
os.makedirs(pkg, exist_ok=True)

# Salin 4 file audio MP3 dari folder www/ ke res/raw/
raw_dir = "android/app/src/main/res/raw"
os.makedirs(raw_dir, exist_ok=True)
for aud in ["sholawat.mp3", "adzan.mp3", "istimewa.mp3", "nengneng.mp3"]:
    src_aud = os.path.join("www", aud)
    if os.path.exists(src_aud):
        shutil.copy2(src_aud, os.path.join(raw_dir, aud))

srv_java = """package net.barokaallah.sembilannaga;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.res.AssetFileDescriptor;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import java.util.Calendar;
import java.util.Locale;

public class RealtimeNotifService extends Service {
    public static RealtimeNotifService instance = null;
    public static int koreksiIstiwakDetik = 0;
    public static String daftarJadwal = "Imsak:240,Sobbu:250,Dhuhur:700,Ashar:890,Maghrib:1055,Isya:1125";
    public static String daftarBlok = "";
    public static String templateJudul = "🕋 {{SHOLAT}} {{JAM_SHOLAT}} WIB | -{{COUNTDOWN}}";
    public static String templateIsi = "Nyiapaghi petongan bakto Istiwak...";
    public static int menitSholawat = 21;
    public static int persenVolAdzan = 41;
    public static int persenVolBlok = 71;
    public static boolean audioAktif = true;

    private Handler handler = new Handler(Looper.getMainLooper());
    private Runnable ticker;
    private static MediaPlayer mediaPlayer = null;
    private static boolean sedangBunyi = false;
    private static boolean sedangSholawatAtauAdzan = false;
    private String kunciAudioTerakhir = "";

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel ch = new NotificationChannel("9naga_native_ch", "Jam Istiwak Real-Time", NotificationManager.IMPORTANCE_HIGH);
            ch.setSound(null, null);
            ch.enableVibration(false);
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(ch);
        }
        startForeground(9915, buatNotifikasi());
        ticker = new Runnable() {
            @Override
            public void run() {
                NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
                if (nm != null) nm.notify(9915, buatNotifikasi());
                handler.postDelayed(this, 1000);
            }
        };
        handler.postDelayed(ticker, 1000);
    }

    public static void stopAudio() {
        try {
            if (mediaPlayer != null) {
                if (mediaPlayer.isPlaying()) mediaPlayer.stop();
                mediaPlayer.release();
                mediaPlayer = null;
            }
        } catch (Exception ignored) {}
        sedangBunyi = false;
        sedangSholawatAtauAdzan = false;
    }

    public void putarAudioRaw(String namaRes) {
        if (!audioAktif) return;
        // Senyapkan istimewa & nengneng jika sholawat atau adzan sedang berbunyi
        if (sedangSholawatAtauAdzan && (namaRes.equals("istimewa") || namaRes.equals("nengneng"))) {
            return;
        }
        try {
            int resId = getResources().getIdentifier(namaRes, "raw", getPackageName());
            if (resId == 0) return;

            stopAudio();
            sedangSholawatAtauAdzan = (namaRes.equals("sholawat") || namaRes.equals("adzan"));

            // Setel volume jalur Alarm: 71% untuk istimewa & nengneng, 41% untuk sholawat & adzan
            AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            if (am != null) {
                double persenVol = (namaRes.equals("istimewa") || namaRes.equals("nengneng"))
                    ? (persenVolBlok / 100.0)
                    : (persenVolAdzan / 100.0);
                int maxVol = am.getStreamMaxVolume(AudioManager.STREAM_ALARM);
                int targetVol = (persenVol <= 0) ? 0 : Math.max(1, (int) Math.round(maxVol * persenVol));
                am.setStreamVolume(AudioManager.STREAM_ALARM, targetVol, 0);
            }

            mediaPlayer = new MediaPlayer();
            AssetFileDescriptor afd = getResources().openRawResourceFd(resId);
            if (afd == null) return;
            mediaPlayer.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
            afd.close();

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                mediaPlayer.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build());
            } else {
                mediaPlayer.setAudioStreamType(AudioManager.STREAM_ALARM);
            }

            mediaPlayer.prepare();
            mediaPlayer.setVolume(1.0f, 1.0f);
            mediaPlayer.setOnCompletionListener(mp -> stopAudio());
            mediaPlayer.start();
            sedangBunyi = true;
        } catch (Exception ignored) {
            sedangBunyi = false;
            sedangSholawatAtauAdzan = false;
        }
    }

    private String[] bangunTeksRealtime() {
        Calendar now = Calendar.getInstance();
        int totalDetikLokal = (now.get(Calendar.HOUR_OF_DAY) * 3600) + (now.get(Calendar.MINUTE) * 60) + now.get(Calendar.SECOND);
        int menitSekarang = totalDetikLokal / 60;
        String tglKey = String.format(Locale.US, "%04d-%02d-%02d", now.get(Calendar.YEAR), now.get(Calendar.MONTH) + 1, now.get(Calendar.DAY_OF_MONTH));

        // 1. Hitung Jam Istiwak Mandiri (JJ:MM:DD)
        int totalDetikIstiwak = ((totalDetikLokal + koreksiIstiwakDetik - 43200) % 86400 + 86400) % 86400;
        int jamIst12 = (totalDetikIstiwak / 3600) % 12;
        if (jamIst12 == 0) jamIst12 = 12;
        int mntIst = (totalDetikIstiwak % 3600) / 60;
        int dtkIst = totalDetikIstiwak % 60;
        String teksIstiwak = String.format(Locale.US, "%02d:%02d:%02d", jamIst12, mntIst, dtkIst);

        // 2. Cari Jadwal Sholat Berikutnya & Pemicu Sholawat (21 mnt) / Adzan (0 mnt)
        String namaTarget = "Imsak";
        int menitTarget = 240;
        boolean ketemu = false;

        String[] items = daftarJadwal.split(",");
        for (int i = 0; i < items.length; i++) {
            String[] pair = items[i].split(":");
            if (pair.length == 2) {
                String nm = pair[0].trim();
                int mnt = Integer.parseInt(pair[1].trim());
                int tDetik = mnt * 60;

                if (i == 0) {
                    namaTarget = nm;
                    menitTarget = mnt;
                }
                if (tDetik > totalDetikLokal && !ketemu) {
                    namaTarget = nm;
                    menitTarget = mnt;
                    ketemu = true;
                }

                boolean isWaktuUtama = nm.equalsIgnoreCase("Sobbu") || nm.equalsIgnoreCase("Subuh") ||
                                       nm.equalsIgnoreCase("Dhuhur") || nm.equalsIgnoreCase("Dzuhur") ||
                                       nm.equalsIgnoreCase("Ashar") || nm.equalsIgnoreCase("Asar") ||
                                       nm.equalsIgnoreCase("Maghrib") || nm.equalsIgnoreCase("Isya") || nm.equalsIgnoreCase("Isya'");

                if (isWaktuUtama) {
                    int sisaKeWaktu = (tDetik >= totalDetikLokal) ? (tDetik - totalDetikLokal) : ((86400 - totalDetikLokal) + tDetik);

                    if (menitSholawat > 0 && sisaKeWaktu == (menitSholawat * 60)) {
                        String keySholawat = tglKey + "|sholawat|" + nm;
                        if (!kunciAudioTerakhir.equals(keySholawat)) {
                            kunciAudioTerakhir = keySholawat;
                            putarAudioRaw("sholawat");
                        }
                    } else if (sisaKeWaktu == 0) {
                        String keyAdzan = tglKey + "|adzan|" + nm;
                        if (!kunciAudioTerakhir.equals(keyAdzan)) {
                            kunciAudioTerakhir = keyAdzan;
                            putarAudioRaw("adzan");
                        }
                    }

                }
            }
        }

        // 3. Cek Blok Aktif Saat Ini (Otomatis Update Teks Skor Notif + Sisa Durasi + Bunyi Pergantian Blok)
        String isiFinal = templateIsi.replace("{{ISTIWAK}}", teksIstiwak);

        if (daftarBlok != null && !daftarBlok.isEmpty()) {
            String[] blokItems = daftarBlok.split(";;");
            for (String b : blokItems) {
                String[] p = b.split(java.util.regex.Pattern.quote("|"), -1);
                if (p.length >= 11) {
                    try {
                        int mntMulai   = Integer.parseInt(p[0].trim());
                        int mntSelesai = Integer.parseInt(p[1].trim());
                        int skor       = Integer.parseInt(p[2].trim());

                        boolean aktif = (mntMulai <= mntSelesai)
                            ? (menitSekarang >= mntMulai && menitSekarang < mntSelesai)
                            : (menitSekarang >= mntMulai || menitSekarang < mntSelesai);

                        if (aktif) {
                            // Pemicu audio tepat saat pergantian blok (detik ke-0)
                            if (mntMulai == menitSekarang && (totalDetikLokal % 60 == 0)) {
                                String audio = (skor >= 85) ? "istimewa" : (skor < 50 ? "nengneng" : "");
                                if (!audio.isEmpty()) {
                                    String keyBlok = tglKey + "|" + audio + "|" + mntMulai;
                                    if (!kunciAudioTerakhir.equals(keyBlok)) {
                                        kunciAudioTerakhir = keyBlok;
                                        putarAudioRaw(audio);
                                    }
                                }
                            }

                            // Hitung mundur sisa durasi blok aktif (JJ:MM:DD)
                            int detikSelesai = mntSelesai * 60;
                            int sisaBlokDtk  = (detikSelesai - totalDetikLokal + 86400) % 86400;
                            String sisaBlokStr = String.format(
                                Locale.US, "Karè %02d:%02d:%02d",
                                sisaBlokDtk / 3600, (sisaBlokDtk % 3600) / 60, sisaBlokDtk % 60
                            );

                            String barisAkhirBln = (p.length >= 12 && !p[11].trim().isEmpty()) ? (p[11].trim() + "\\n") : "";
                            String ikonSkor = (skor >= 85) ? "🟢" : (skor >= 75 ? "🔵" : (skor >= 50 ? "🟡" : "🔴"));
                            isiFinal = ikonSkor + " " + skor + "% " + p[3] + " ⏱️" + sisaBlokStr + "\\n" +
                                       "📅" + p[4] + ", " + p[5] + " 🕑" + teksIstiwak + " WIS\\n" +
                                       barisAkhirBln +
                                       "🧭 Saè: " + p[6] + " • Jhâuwi: " + p[7] + "\\n" +
                                       "👕 Bhârna: " + p[8] + " (" + p[9] + ")\\n" +
                                       p[10];
                            break;

                        }
                    } catch (Exception ignored) {}
                }
            }
        }

        int jamSholat = menitTarget / 60;
        int mntSholat = menitTarget % 60;
        int targetDetik = menitTarget * 60;
        int selisih = (targetDetik > totalDetikLokal)
            ? (targetDetik - totalDetikLokal)
            : ((86400 - totalDetikLokal) + targetDetik);
        int jamSisa = selisih / 3600;
        int mntSisa = (selisih % 3600) / 60;
        int dtkSisa = selisih % 60;

        String jamSholatStr = String.format(Locale.US, "%02d:%02d", jamSholat, mntSholat);
        String countdownStr = String.format(Locale.US, "%02d:%02d:%02d", jamSisa, mntSisa, dtkSisa);

        String judul = templateJudul
            .replace("{{SHOLAT}}", namaTarget)
            .replace("{{JAM_SHOLAT}}", jamSholatStr)
            .replace("{{COUNTDOWN}}", countdownStr);

        return new String[]{judul, isiFinal};
    }

    private Notification buatNotifikasi() {
        Intent intent = new Intent(this, MainActivity.class);
        PendingIntent pi = PendingIntent.getActivity(this, 0, intent, PendingIntent.FLAG_IMMUTABLE);
        String[] teks = bangunTeksRealtime();

        Notification.Builder b = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            ? new Notification.Builder(this, "9naga_native_ch")
            : new Notification.Builder(this);

        b.setContentTitle(teks[0])
            .setContentText(teks[1])
            .setStyle(new Notification.BigTextStyle().bigText(teks[1]))
            .setSmallIcon(R.drawable.ic_stat_9naga)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setContentIntent(pi);

        if (sedangBunyi) {
            Intent stopIntent = new Intent(this, RealtimeNotifService.class);
            stopIntent.setAction("STOP_AUDIO");
            PendingIntent stopPi = PendingIntent.getService(this, 1, stopIntent, PendingIntent.FLAG_IMMUTABLE);
            b.addAction(android.R.drawable.ic_media_pause, "⏹ Ambuwâghi Sowara", stopPi);
        }

        return b.build();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && "STOP_AUDIO".equals(intent.getAction())) {
            stopAudio();
            NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(9915, buatNotifikasi());
        }
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        instance = null;
        handler.removeCallbacks(ticker);
        stopAudio();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
"""

with open(os.path.join(pkg, "RealtimeNotifService.java"), "w", encoding="utf-8") as f:
    f.write(srv_java)

main_java = """package net.barokaallah.sembilannaga;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import java.util.ArrayList;
import java.util.List;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            getWindow().setStatusBarColor(android.graphics.Color.parseColor("#00595c"));
            getWindow().setNavigationBarColor(android.graphics.Color.parseColor("#00595c"));
        }
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void syncData(int koreksiDetik, String jadwalStr, String templateJudul, String templateIsi, String blokStr, int mntSholawat, int volAdzan, int volBlok) {
                    RealtimeNotifService.koreksiIstiwakDetik = koreksiDetik;
                    RealtimeNotifService.menitSholawat = mntSholawat;
                    RealtimeNotifService.persenVolAdzan = volAdzan;
                    RealtimeNotifService.persenVolBlok = volBlok;
                    if (jadwalStr != null && !jadwalStr.isEmpty()) RealtimeNotifService.daftarJadwal = jadwalStr;
                    if (templateJudul != null && !templateJudul.isEmpty()) RealtimeNotifService.templateJudul = templateJudul;
                    if (templateIsi != null && !templateIsi.isEmpty()) RealtimeNotifService.templateIsi = templateIsi;
                    if (blokStr != null && !blokStr.isEmpty()) RealtimeNotifService.daftarBlok = blokStr;
                }
                @JavascriptInterface
                public void mulaiService() { jalankanLayanan(); }
                @JavascriptInterface
                public void stopService() {
                    MainActivity.this.stopService(new Intent(MainActivity.this, RealtimeNotifService.class));
                }
                @JavascriptInterface
                public void stopAudioNative() {
                    RealtimeNotifService.stopAudio();
                    Intent stopIntent = new Intent(MainActivity.this, RealtimeNotifService.class);
                    stopIntent.setAction("STOP_AUDIO");
                    startService(stopIntent);
                }
                @JavascriptInterface
                public void tesAudioNative(String jenis) {
                    if (RealtimeNotifService.instance != null) {
                        RealtimeNotifService.instance.putarAudioRaw(jenis);
                    }
                }
                @JavascriptInterface
                public void putarAudioBlok(String jenis) {
                    if (RealtimeNotifService.instance != null) {
                        RealtimeNotifService.instance.putarAudioRaw(jenis);
                    }
                }

                @JavascriptInterface
                public String ambilJsonPusat(String urlStr) {
                    try {
                        java.net.URL url = new java.net.URL(urlStr);
                        java.net.HttpURLConnection conn = (java.net.HttpURLConnection) url.openConnection();
                        conn.setRequestMethod("GET");
                        conn.setConnectTimeout(5000);
                        conn.setReadTimeout(5000);
                        conn.setUseCaches(false);
                        if (conn.getResponseCode() == 200) {
                            java.io.BufferedReader br = new java.io.BufferedReader(
                                new java.io.InputStreamReader(conn.getInputStream(), "UTF-8")
                            );
                            StringBuilder sb = new StringBuilder();
                            String line;
                            while ((line = br.readLine()) != null) sb.append(line);
                            br.close();
                            return sb.toString();
                        }
                    } catch (Exception ignored) {}
                    return "";
                }
            }, "Android9Naga");
        }


        List<String> izinList = new ArrayList<>();
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            izinList.add(Manifest.permission.ACCESS_FINE_LOCATION);
            izinList.add(Manifest.permission.ACCESS_COARSE_LOCATION);
        }
        if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            izinList.add(Manifest.permission.POST_NOTIFICATIONS);
        }
        if (!izinList.isEmpty()) {
            ActivityCompat.requestPermissions(this, izinList.toArray(new String[0]), 101);
        }
        jalankanLayanan();
    }

    private void jalankanLayanan() {
        Intent i = new Intent(this, RealtimeNotifService.class);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            startForegroundService(i);
        } else {
            startService(i);
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == 101) {
            jalankanLayanan();
        }
    }
}
"""

with open(os.path.join(pkg, "MainActivity.java"), "w", encoding="utf-8") as f:
    f.write(main_java)

m_path = "android/app/src/main/AndroidManifest.xml"
with open(m_path, "r", encoding="utf-8") as f:
    m = f.read()

perms = '''<uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />'''

if "android.permission.ACCESS_FINE_LOCATION" not in m:
    m = m.replace('<uses-permission android:name="android.permission.INTERNET" />', perms, 1)

srv = '''    <service android:name=".RealtimeNotifService" android:exported="false" />
</application>'''

if ".RealtimeNotifService" not in m:
    m = m.replace("</application>", srv, 1)

with open(m_path, "w", encoding="utf-8") as f:
    f.write(m)

print("Konfigurasi native terpadu berhasil!")
