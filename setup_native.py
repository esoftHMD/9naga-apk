import os

pkg = "android/app/src/main/java/net/barokaallah/sembilannaga"
os.makedirs(pkg, exist_ok=True)

srv_java = """package net.barokaallah.sembilannaga;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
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
    public static String daftarJadwal = "Imsak:240,Sobbu:250,Thulu':335,Dhuha:360,Dhuhur:700,Asar:890,Maghrib:1055,Isya':1125";
    public static String templateJudul = "🕋 {{SHOLAT}} {{JAM_SHOLAT}} WIB | -{{COUNTDOWN}}";
    public static String templateIsi = "Nyiapaghi petongan bakto Istiwak...";
    public static boolean audioAktif = true;

    private Handler handler = new Handler(Looper.getMainLooper());
    private Runnable ticker;
    private static MediaPlayer mediaPlayer = null;
    private static boolean sedangBunyi = false;
    private String kunciAudioTerakhir = "";

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel ch = new NotificationChannel(
                "9naga_native_ch",
                "Jam Istiwak & Sholat Real-Time",
                NotificationManager.IMPORTANCE_LOW
            );
            ch.setSound(null, null);
            ch.enableVibration(false);
            ch.setShowBadge(false);
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(ch);
        }

        Notification notifAwal = buatNotifikasi();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(9915, notifAwal, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(9915, notifAwal);
        }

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
    }

    public void putarAudioRaw(String namaRes) {
        if (!audioAktif) return;
        try {
            int resId = getResources().getIdentifier(namaRes, "raw", getPackageName());
            if (resId == 0) return;

            stopAudio();

            AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            if (am != null) {
                int maxVol = am.getStreamMaxVolume(AudioManager.STREAM_ALARM);
                int targetVol = Math.max(1, (int) Math.round(maxVol * 0.41));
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
        }
    }

    private String[] bangunTeksRealtime() {
        Calendar now = Calendar.getInstance();
        int totalDetikLokal = (now.get(Calendar.HOUR_OF_DAY) * 3600) + (now.get(Calendar.MINUTE) * 60) + now.get(Calendar.SECOND);
        String tglKey = String.format(Locale.US, "%04d-%02d-%02d", now.get(Calendar.YEAR), now.get(Calendar.MONTH) + 1, now.get(Calendar.DAY_OF_MONTH));

        int totalDetikIstiwak = ((totalDetikLokal + koreksiIstiwakDetik - 43200) % 86400 + 86400) % 86400;
        int jamIst12 = (totalDetikIstiwak / 3600) % 12;
        if (jamIst12 == 0) jamIst12 = 12;
        int mntIst = (totalDetikIstiwak % 3600) / 60;
        int dtkIst = totalDetikIstiwak % 60;
        String teksIstiwak = String.format(Locale.US, "%02d:%02d:%02d", jamIst12, mntIst, dtkIst);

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

                boolean isWaktuSholawat = nm.equalsIgnoreCase("Sobbu") || nm.equalsIgnoreCase("Subuh") ||
                                          nm.equalsIgnoreCase("Thulu'") || nm.equalsIgnoreCase("Thuluk") ||
                                          nm.equalsIgnoreCase("Dhuhur") || nm.equalsIgnoreCase("Dzuhur") ||
                                          nm.equalsIgnoreCase("Ashar") || nm.equalsIgnoreCase("Asar") ||
                                          nm.equalsIgnoreCase("Maghrib") || nm.equalsIgnoreCase("Isya") || nm.equalsIgnoreCase("Isya'");

                boolean isWaktuAdzan = nm.equalsIgnoreCase("Sobbu") || nm.equalsIgnoreCase("Subuh") ||
                                       nm.equalsIgnoreCase("Dhuhur") || nm.equalsIgnoreCase("Dzuhur") ||
                                       nm.equalsIgnoreCase("Ashar") || nm.equalsIgnoreCase("Asar") ||
                                       nm.equalsIgnoreCase("Maghrib") || nm.equalsIgnoreCase("Isya") || nm.equalsIgnoreCase("Isya'");

                int sisaKeWaktu = (tDetik >= totalDetikLokal) ? (tDetik - totalDetikLokal) : ((86400 - totalDetikLokal) + tDetik);

                if (isWaktuSholawat && sisaKeWaktu == 1260) {
                    String keySholawat = tglKey + "|sholawat|" + nm;
                    if (!kunciAudioTerakhir.equals(keySholawat)) {
                        kunciAudioTerakhir = keySholawat;
                        putarAudioRaw("sholawat");
                    }
                } else if (isWaktuAdzan && sisaKeWaktu == 0) {
                    String keyAdzan = tglKey + "|adzan|" + nm;
                    if (!kunciAudioTerakhir.equals(keyAdzan)) {
                        kunciAudioTerakhir = keyAdzan;
                        putarAudioRaw("adzan");
                    }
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

        String isiFinal = templateIsi.replace("{{ISTIWAK}}", teksIstiwak);

        return new String[]{judul, isiFinal};
    }

    private Notification buatNotifikasi() {
        Intent intent = new Intent(this, MainActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(this, 0, intent, PendingIntent.FLAG_IMMUTABLE);
        String[] teks = bangunTeksRealtime();

        Notification.Builder b = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            ? new Notification.Builder(this, "9naga_native_ch")
            : new Notification.Builder(this);

        b.setContentTitle(teks[0])
            .setContentText(teks[1])
            .setStyle(new Notification.BigTextStyle().bigText(teks[1]))
            .setSmallIcon(R.drawable.ic_stat_9naga)
            .setColor(0xFF00595C)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setContentIntent(pi);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            b.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE);
        }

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
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;
import java.util.ArrayList;
import java.util.List;

public class MainActivity extends BridgeActivity {
    private GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            getWindow().setStatusBarColor(android.graphics.Color.parseColor("#00595c"));
            getWindow().setNavigationBarColor(android.graphics.Color.parseColor("#00595c"));
        }
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().getSettings().setGeolocationEnabled(true);
            this.bridge.getWebView().setWebChromeClient(new BridgeWebChromeClient(this.bridge) {
                @Override
                public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                        callback.invoke(origin, true, false);
                    } else {
                        geoOrigin = origin;
                        geoCallback = callback;
                        ActivityCompat.requestPermissions(MainActivity.this, new String[]{
                            Manifest.permission.ACCESS_FINE_LOCATION,
                            Manifest.permission.ACCESS_COARSE_LOCATION
                        }, 102);
                    }
                }
            });

            this.bridge.getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void syncData(int koreksiDetik, String jadwalStr, String templateJudul, String templateIsi) {
                    RealtimeNotifService.koreksiIstiwakDetik = koreksiDetik;
                    if (jadwalStr != null && !jadwalStr.isEmpty()) {
                        RealtimeNotifService.daftarJadwal = jadwalStr;
                    }
                    if (templateJudul != null && !templateJudul.isEmpty()) {
                        RealtimeNotifService.templateJudul = templateJudul;
                    }
                    if (templateIsi != null && !templateIsi.isEmpty()) {
                        RealtimeNotifService.templateIsi = templateIsi;
                    }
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
                    } else {
                        jalankanLayanan();
                    }
                }
            }, "Android9Naga");
        }

        List<String> permsToRequest = new ArrayList<>();
        if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            permsToRequest.add(Manifest.permission.POST_NOTIFICATIONS);
        }
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            permsToRequest.add(Manifest.permission.ACCESS_FINE_LOCATION);
            permsToRequest.add(Manifest.permission.ACCESS_COARSE_LOCATION);
        }

        if (!permsToRequest.isEmpty()) {
            ActivityCompat.requestPermissions(this, permsToRequest.toArray(new String[0]), 101);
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
        } else if (requestCode == 102 && geoCallback != null) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            geoCallback.invoke(geoOrigin, granted, false);
            geoCallback = null;
            geoOrigin = null;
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
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />'''

if "FOREGROUND_SERVICE_MEDIA_PLAYBACK" not in m:
    m = m.replace('<uses-permission android:name="android.permission.INTERNET" />', perms, 1)

srv = '''    <service
        android:name=".RealtimeNotifService"
        android:foregroundServiceType="mediaPlayback"
        android:exported="false" />
</application>'''

if "RealtimeNotifService" not in m:
    m = m.replace("</application>", srv, 1)

with open(m_path, "w", encoding="utf-8") as f:
    f.write(m)

print("Konfigurasi native Android 14+ dan GPS berhasil!")
