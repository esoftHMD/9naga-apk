import os
import re
import shutil
import xml.etree.ElementTree as ET

pkg = "android/app/src/main/java/net/barokaallah/sembilannaga"
os.makedirs(pkg, exist_ok=True)

# 1. Salin hanya sholawat.mp3 dan adzan.mp3 dari folder www/ ke res/raw/
raw_dir = "android/app/src/main/res/raw"
os.makedirs(raw_dir, exist_ok=True)
for aud in ["sholawat.mp3", "adzan.mp3"]:
    src_aud = os.path.join("www", aud)
    if os.path.exists(src_aud):
        shutil.copy2(src_aud, os.path.join(raw_dir, aud))

for lama in ["istimewa.mp3", "nengneng.mp3"]:
    path_lama = os.path.join(raw_dir, lama)
    if os.path.exists(path_lama):
        os.remove(path_lama)

# 2. Tulis PengumumanBandaraHelper.java (Bel pembuka nada naik, penutup nada turun)
helper_java = """package net.barokaallah.sembilannaga;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.util.Locale;

public class PengumumanBandaraHelper {
    private static TextToSpeech tts;
    private static boolean ttsSiap = false;
    private static AudioTrack trackAktif;
    private static final Handler handler = new Handler(Looper.getMainLooper());
    public static volatile boolean sedangPengumuman = false;

    public static void init(Context context) {
        if (tts != null) return;
        try {
            tts = new TextToSpeech(context.getApplicationContext(), status -> {
                if (status == TextToSpeech.SUCCESS && tts != null) {
                    try {
                        int res = tts.setLanguage(new Locale("id", "ID"));
                        tts.setSpeechRate(0.85f);
                        tts.setPitch(0.96f);
                        ttsSiap = (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED);
                    } catch (Exception ignored) {
                        ttsSiap = false;
                    }
                }
            });
        } catch (Exception ignored) {
            tts = null;
            ttsSiap = false;
        }
    }

    public static void stopSemua() {
        sedangPengumuman = false;
        handler.removeCallbacksAndMessages(null);
        if (tts != null) {
            try { tts.stop(); } catch (Exception ignored) {}
        }
        if (trackAktif != null) {
            try {
                trackAktif.stop();
                trackAktif.release();
            } catch (Exception ignored) {}
            trackAktif = null;
        }
    }

    public static synchronized void putarPengumuman(Context context, String teks, int volumePersen) {
        if (RealtimeNotifService.sedangBunyi) return;
        init(context);
        stopSemua();

        float skalaVol = Math.max(0f, Math.min(100f, volumePersen)) / 100f;
        if (skalaVol <= 0f || teks == null || teks.trim().isEmpty()) return;

        sedangPengumuman = true;

        try {
            AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
            if (am != null) {
                int maxVol = am.getStreamMaxVolume(AudioManager.STREAM_ALARM);
                int targetVol = Math.max(1, (int) Math.round(maxVol * skalaVol));
                am.setStreamVolume(AudioManager.STREAM_ALARM, targetVol, 0);
            }
        } catch (Exception ignored) {}

        new Thread(() -> {
            if (!sedangPengumuman) return;
            mainkanBelSintetis(1.0f, true);

            handler.post(() -> {
                if (!sedangPengumuman) return;
                if (tts != null && ttsSiap) {
                    try {
                        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                            @Override
                            public void onStart(String utteranceId) {}

                            @Override
                            public void onDone(String utteranceId) {
                                new Thread(() -> {
                                    try { Thread.sleep(300); } catch (InterruptedException ignored) {}
                                    if (sedangPengumuman) {
                                        mainkanBelSintetis(1.0f, false);
                                    }
                                    sedangPengumuman = false;
                                }).start();
                            }

                            @Override
                            public void onError(String utteranceId) {
                                sedangPengumuman = false;
                            }
                        });

                        Bundle params = new Bundle();
                        params.putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, AudioManager.STREAM_ALARM);
                        params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1.0f);
                        tts.speak(teks, TextToSpeech.QUEUE_FLUSH, params, "9NAGA_ANNOUNCE");
                    } catch (Exception ignored) {
                        sedangPengumuman = false;
                    }
                } else {
                    sedangPengumuman = false;
                }
            });
        }).start();
    }

    private static void mainkanBelSintetis(float volume, boolean isPembuka) {
        int sampleRate = 22050;
        double[] freqs = isPembuka
                ? new double[]{392.00, 523.25, 659.25, 783.99}
                : new double[]{783.99, 659.25, 523.25};
        double[] durasi = isPembuka
                ? new double[]{0.38, 0.38, 0.38, 1.30}
                : new double[]{0.35, 0.35, 1.20};

        int totalSamples = 0;
        for (double d : durasi) totalSamples += (int) (d * sampleRate);

        short[] buffer = new short[totalSamples];
        int pos = 0;

        for (int n = 0; n < freqs.length; n++) {
            int len = (int) (durasi[n] * sampleRate);
            boolean nadaTerakhir = (n == freqs.length - 1);
            for (int i = 0; i < len && (pos + i) < totalSamples; i++) {
                double t = (double) i / sampleRate;
                double env = Math.min(1.0, t / 0.02) * Math.exp(-t * (nadaTerakhir ? 1.6 : 2.8));
                double wave = Math.sin(2.0 * Math.PI * freqs[n] * t)
                            + 0.30 * Math.sin(2.0 * Math.PI * (freqs[n] * 2.0) * t);
                double sample = wave * env * volume * 0.45;
                buffer[pos + i] = (short) Math.max(-32767, Math.min(32767, sample * 32767));
            }
            pos += len;
        }

        try {
            AudioAttributes attr = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
            AudioFormat fmt = new AudioFormat.Builder()
                    .setSampleRate(sampleRate)
                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                    .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                    .build();

            trackAktif = new AudioTrack(attr, fmt, buffer.length * 2, AudioTrack.MODE_STATIC, AudioManager.AUDIO_SESSION_ID_GENERATE);
            trackAktif.write(buffer, 0, buffer.length);
            trackAktif.play();
            Thread.sleep((long) ((totalSamples / (double) sampleRate) * 1000));
        } catch (Exception ignored) {}
    }
}
"""

with open(os.path.join(pkg, "PengumumanBandaraHelper.java"), "w", encoding="utf-8") as f:
    f.write(helper_java)

# 3. Tulis AppUpdaterHelper.java (In-App Download APK & Auto-Buka Installer)
updater_java = """package net.barokaallah.sembilannaga;

import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;
import android.widget.Toast;
import androidx.core.content.FileProvider;
import java.io.File;

public class AppUpdaterHelper {
    private static long downloadIdAktif = -1L;
    private static File fileApkTarget = null;
    private static BroadcastReceiver receiverTerdaftar = null;

    public static void mulaiDownloadDanInstall(Context context, String urlApk, String namaVersi) {
        try {
            Context appCtx = context.getApplicationContext();

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                if (!appCtx.getPackageManager().canRequestPackageInstalls()) {
                    Toast.makeText(appCtx, "Aktifaghi izin 'Pasang aplikasi' ka'angghuy 9Naghâh, lajhu cobâ pole.", Toast.LENGTH_LONG).show();
                    Intent intentIzin = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES);
                    intentIzin.setData(Uri.parse("package:" + appCtx.getPackageName()));
                    intentIzin.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    appCtx.startActivity(intentIzin);
                    return;
                }
            }

            String versiBersih = (namaVersi != null && !namaVersi.trim().isEmpty())
                    ? namaVersi.replaceAll("[^0-9A-Za-z._-]", "")
                    : "update";
            String namaFile = "9Naghah-v" + versiBersih + ".apk";

            File dirDownload = appCtx.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            if (dirDownload != null && !dirDownload.exists()) dirDownload.mkdirs();

            fileApkTarget = new File(dirDownload, namaFile);
            if (fileApkTarget.exists()) {
                fileApkTarget.delete();
            }

            DownloadManager dm = (DownloadManager) appCtx.getSystemService(Context.DOWNLOAD_SERVICE);
            if (dm == null) return;

            DownloadManager.Request req = new DownloadManager.Request(Uri.parse(urlApk));
            req.setTitle("Ngunduh Update 9Naghâh v" + versiBersih);
            req.setDescription("Nantos sakejjhâ', layar instalasi bhâkal muncul otomatis...");
            req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            req.setDestinationUri(Uri.fromFile(fileApkTarget));
            req.setMimeType("application/vnd.android.package-archive");

            if (receiverTerdaftar == null) {
                receiverTerdaftar = new BroadcastReceiver() {
                    @Override
                    public void onReceive(Context ctx, Intent intent) {
                        long idSelesai = intent.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1L);
                        if (idSelesai == downloadIdAktif && fileApkTarget != null && fileApkTarget.exists()) {
                            bukaInstallerApk(ctx, fileApkTarget);
                        }
                    }
                };
                IntentFilter filter = new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE);
                if (Build.VERSION.SDK_INT >= 33) {
                    appCtx.registerReceiver(receiverTerdaftar, filter, Context.RECEIVER_EXPORTED);
                } else {
                    appCtx.registerReceiver(receiverTerdaftar, filter);
                }
            }

            downloadIdAktif = dm.enqueue(req);
            Toast.makeText(appCtx, "Ngunduh update è latar belakang...", Toast.LENGTH_SHORT).show();
        } catch (Exception e) {
            try {
                Intent browserIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(urlApk));
                browserIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.getApplicationContext().startActivity(browserIntent);
            } catch (Exception ignored) {}
        }
    }

    private static void bukaInstallerApk(Context context, File fileApk) {
        try {
            Uri apkUri = FileProvider.getUriForFile(
                context,
                context.getPackageName() + ".fileprovider",
                fileApk
            );
            Intent installIntent = new Intent(Intent.ACTION_VIEW);
            installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            installIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            installIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            context.startActivity(installIntent);
        } catch (Exception ignored) {}
    }
}
"""

with open(os.path.join(pkg, "AppUpdaterHelper.java"), "w", encoding="utf-8") as f:
    f.write(updater_java)

# 4. Tulis RealtimeNotifService.java
srv_java = """package net.barokaallah.sembilannaga;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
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
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class RealtimeNotifService extends Service {
    public static RealtimeNotifService instance = null;
    public static int koreksiIstiwakDetik = 0;
    public static String daftarJadwal = "Imsak:240,Sobbu:250,Dhuhur:700,Ashar:890,Maghrib:1055,Isya:1125";
    public static String daftarBlok = "";
    public static String templateJudul = "{{SHOLAT}} {{JAM_SHOLAT}} WIB | -{{COUNTDOWN}}";
    public static String templateIsi = "Nyiapaghi petongan bakto Istiwak...";
    public static int menitSholawat = 21;
    public static int persenVolAdzan = 41;
    public static boolean audioAktif = true;

    public static int pengingatMenitSebelum = 5;
    public static int pengingatVolume = 21;
    public static String pengingatDaftarItem = "";
    public static boolean pengingatSertakanTigaUnsur = false;

    private Handler handler = new Handler(Looper.getMainLooper());
    private Runnable ticker;
    private static MediaPlayer mediaPlayer = null;
    public static volatile boolean sedangBunyi = false;
    private String kunciAudioTerakhir = "";
    private String kunciPengingatTerakhir = "";

    public static void simpanPrefs(Context ctx) {
        try {
            SharedPreferences sp = ctx.getSharedPreferences("9naga_prefs", Context.MODE_PRIVATE);
            sp.edit()
                .putInt("koreksiIstiwakDetik", koreksiIstiwakDetik)
                .putString("daftarJadwal", daftarJadwal)
                .putString("daftarBlok", daftarBlok)
                .putString("templateJudul", templateJudul)
                .putString("templateIsi", templateIsi)
                .putInt("menitSholawat", menitSholawat)
                .putInt("persenVolAdzan", persenVolAdzan)
                .putInt("pengingatMenitSebelum", pengingatMenitSebelum)
                .putInt("pengingatVolume", pengingatVolume)
                .putString("pengingatDaftarItem", pengingatDaftarItem)
                .putBoolean("pengingatSertakanTigaUnsur", pengingatSertakanTigaUnsur)
                .apply();
        } catch (Exception ignored) {}
    }

    public static void muatPrefs(Context ctx) {
        try {
            SharedPreferences sp = ctx.getSharedPreferences("9naga_prefs", Context.MODE_PRIVATE);
            koreksiIstiwakDetik = sp.getInt("koreksiIstiwakDetik", koreksiIstiwakDetik);
            daftarJadwal = sp.getString("daftarJadwal", daftarJadwal);
            daftarBlok = sp.getString("daftarBlok", daftarBlok);
            templateJudul = sp.getString("templateJudul", templateJudul);
            templateIsi = sp.getString("templateIsi", templateIsi);
            menitSholawat = sp.getInt("menitSholawat", menitSholawat);
            persenVolAdzan = sp.getInt("persenVolAdzan", persenVolAdzan);
            pengingatMenitSebelum = sp.getInt("pengingatMenitSebelum", pengingatMenitSebelum);
            pengingatVolume = sp.getInt("pengingatVolume", pengingatVolume);
            pengingatDaftarItem = sp.getString("pengingatDaftarItem", pengingatDaftarItem);
            pengingatSertakanTigaUnsur = sp.getBoolean("pengingatSertakanTigaUnsur", pengingatSertakanTigaUnsur);
        } catch (Exception ignored) {}
    }

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
        muatPrefs(this);
        PengumumanBandaraHelper.init(this);

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationChannel ch = new NotificationChannel("9naga_native_ch", "Jam Istiwak Real-Time", NotificationManager.IMPORTANCE_LOW);
                ch.setSound(null, null);
                ch.enableVibration(false);
                ch.setShowBadge(false);
                NotificationManager nm = getSystemService(NotificationManager.class);
                if (nm != null) nm.createNotificationChannel(ch);
            }

            Notification notif = buatNotifikasi();
            if (Build.VERSION.SDK_INT >= 34) {
                try {
                    startForeground(9915, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE | ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
                } catch (Exception e) {
                    startForeground(9915, notif);
                }
            } else {
                startForeground(9915, notif);
            }
        } catch (Exception ignored) {}

        ticker = new Runnable() {
            @Override
            public void run() {
                try {
                    NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
                    if (nm != null) nm.notify(9915, buatNotifikasi());
                } catch (Exception ignored) {}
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
        PengumumanBandaraHelper.stopSemua();

        if (AlarmAlertActivity.instance != null) {
            try { AlarmAlertActivity.instance.finish(); } catch (Exception ignored) {}
        }
    }

    public void putarAudioRaw(String namaRes) {
        if (!audioAktif) return;
        if (!namaRes.equals("sholawat") && !namaRes.equals("adzan")) return;

        try {
            int resId = getResources().getIdentifier(namaRes, "raw", getPackageName());
            if (resId == 0) return;

            stopAudio();

            AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            if (am != null) {
                double persenVol = persenVolAdzan / 100.0;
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
        }
    }

    private Map<String, String> parseDaftarPengingatAktif() {
        Map<String, String> map = new HashMap<>();
        if (pengingatDaftarItem == null || pengingatDaftarItem.isEmpty()) return map;

        String[] baris = pengingatDaftarItem.split(java.util.regex.Pattern.quote("||"));
        for (String item : baris) {
            String[] bagian = item.split("~", 3);
            if (bagian.length == 3 && "1".equals(bagian[1].trim())) {
                map.put(bagian[0].trim(), bagian[2].trim());
            }
        }
        return map;
    }

    private String mapNamaSholatKeId(String nm) {
        String s = nm.toLowerCase(Locale.US).trim();
        if (s.contains("imsak")) return "imsak";
        if (s.contains("sobbu") || s.contains("subuh")) return "subuh";
        if (s.contains("thuluk") || s.contains("thulu") || s.contains("terbit")) return "thuluk";
        if (s.contains("dhuha") || s.contains("duha")) return "dhuha";
        if (s.contains("dhuhur") || s.contains("dzuhur")) return "dzuhur";
        if (s.contains("ashar") || s.contains("asar")) return "ashar";
        if (s.contains("maghrib")) return "maghrib";
        if (s.contains("isya")) return "isya";
        return "";
    }

    private String ambilDaftarSholatAktif(String namaSholatTarget) {
        String w = namaSholatTarget.toLowerCase(Locale.US);
        boolean isJumat = (Calendar.getInstance().get(Calendar.DAY_OF_WEEK) == Calendar.FRIDAY);

        if (w.contains("subuh") || w.contains("sobbu") || w.contains("imsak")) {
            return "Qabliyah Isya' • Isya' • Ba'diyah Isya' • Tahajud • Tasbih • Taubat • Hajat • Istikharah • Birrul Walidain • Lidaf'il Bala • Mutlak • Witir • Qabliyah Sobbu • Sobbu";
        } else if (w.contains("thulu") || w.contains("terbit") || w.contains("syuruq") || w.contains("dhuha")) {
            return "Qabliyah Sobbu • Sobbu • Dhuha • Mutlak";
        } else if (w.contains("dhuhur") || w.contains("dzuhur") || w.contains("juma")) {
            if (isJumat || w.contains("juma")) {
                return "Dhuha • Mutlak • Qabliyah Juma'at • Juma'at • Ba'diyah Juma'at • Qabliyah Dhuhur • Dhuhur • Ba'diyah Dhuhur";
            }
            return "Dhuha • Mutlak • Qabliyah Dhuhur • Dhuhur • Ba'diyah Dhuhur";
        } else if (w.contains("asar") || w.contains("ashar")) {
            if (isJumat) {
                return "Qabliyah Juma'at • Juma'at • Ba'diyah Juma'at • Qabliyah Dhuhur • Dhuhur • Ba'diyah Dhuhur • Qabliyah Asar • Asar";
            }
            return "Qabliyah Dhuhur • Dhuhur • Ba'diyah Dhuhur • Mutlak • Qabliyah Asar • Asar";
        } else if (w.contains("maghrib")) {
            return "Qabliyah Asar • Asar • Qabliyah Maghrib • Maghrib • Ba'diyah Maghrib • Awwabin";
        } else if (w.contains("isya")) {
            return "Qabliyah Maghrib • Maghrib • Ba'diyah Maghrib • Awwabin • Qabliyah Isya' • Isya' • Ba'diyah Isya' • Tahajud • Tasbih • Taubat • Hajat • Istikharah • Birrul Walidain • Lidaf'il Bala • Mutlak • Witir";
        }
        return "Mutlak";
    }

    private String[] bangunTeksRealtime() {
        Calendar now = Calendar.getInstance();
        int totalDetikLokal = (now.get(Calendar.HOUR_OF_DAY) * 3600) + (now.get(Calendar.MINUTE) * 60) + now.get(Calendar.SECOND);
        int menitSekarang = totalDetikLokal / 60;
        String tglKey = String.format(Locale.US, "%04d-%02d-%02d", now.get(Calendar.YEAR), now.get(Calendar.MONTH) + 1, now.get(Calendar.DAY_OF_MONTH));

        int totalDetikIstiwak = ((totalDetikLokal + koreksiIstiwakDetik - 43200) % 86400 + 86400) % 86400;
        int jamIst12 = (totalDetikIstiwak / 3600) % 12;
        if (jamIst12 == 0) jamIst12 = 12;
        int mntIst = (totalDetikIstiwak % 3600) / 60;
        int dtkIst = totalDetikIstiwak % 60;
        String teksIstiwak = String.format(Locale.US, "%02d:%02d:%02d", jamIst12, mntIst, dtkIst);

        Map<String, String> pengingatAktif = parseDaftarPengingatAktif();

        String namaTarget = "Imsak";
        int menitTarget = 240;
        boolean ketemu = false;

        String[] items = daftarJadwal.split(",");
        for (int i = 0; i < items.length; i++) {
            String[] pair = items[i].split(":");
            if (pair.length == 2) {
                try {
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

                    String idWaktu = mapNamaSholatKeId(nm);
                    boolean isSholatWajib = idWaktu.equals("subuh") || idWaktu.equals("dzuhur") ||
                                            idWaktu.equals("ashar") || idWaktu.equals("maghrib") || idWaktu.equals("isya");

                    int sisaKeWaktu = (tDetik >= totalDetikLokal) ? (tDetik - totalDetikLokal) : ((86400 - totalDetikLokal) + tDetik);

                    if (!idWaktu.isEmpty() && pengingatAktif.containsKey(idWaktu)) {
                        int offsetMenit = isSholatWajib ? (menitSholawat + pengingatMenitSebelum) : pengingatMenitSebelum;
                        if (sisaKeWaktu == (offsetMenit * 60)) {
                            String keyIngat = tglKey + "|ingat_sholat|" + idWaktu;
                            if (!kunciPengingatTerakhir.equals(keyIngat)) {
                                kunciPengingatTerakhir = keyIngat;
                                PengumumanBandaraHelper.putarPengumuman(this, pengingatAktif.get(idWaktu), pengingatVolume);
                            }
                        }
                    }

                    if (isSholatWajib) {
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
                } catch (Exception ignored) {}
            }
        }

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
                            if (mntMulai == menitSekarang && (totalDetikLokal % 60 == 0)) {
                                String idSkor = "skor_jhube";
                                if (skor >= 85)      idSkor = "skor_sangat_becce";
                                else if (skor >= 75) idSkor = "skor_becce";
                                else if (skor >= 50) idSkor = "skor_aman";

                                if (pengingatAktif.containsKey(idSkor)) {
                                    String keyBlok = tglKey + "|ingat_blok|" + idSkor + "|" + mntMulai;
                                    if (!kunciPengingatTerakhir.equals(keyBlok)) {
                                        kunciPengingatTerakhir = keyBlok;

                                        StringBuilder sbUcapan = new StringBuilder(pengingatAktif.get(idSkor));

                                        if (pengingatSertakanTigaUnsur) {
                                            String unsurLengkap = (p.length >= 13)
                                                ? p[12].replaceAll("[()]", " ")
                                                       .replaceAll("[—•]", ",")
                                                       .replaceAll("\\s+", " ")
                                                       .trim()
                                                : "";

                                            if (!p[6].trim().isEmpty()) {
                                                sbUcapan.append(" Arah se sae ka ").append(p[6].trim());
                                                if (!p[7].trim().isEmpty()) {
                                                    sbUcapan.append(", sareng jhauwi arah ").append(p[7].trim());
                                                }
                                                sbUcapan.append(".");
                                            }
                                            if (!p[8].trim().isEmpty()) {
                                                sbUcapan.append(" Bharna kalambhi se sae ").append(p[8].trim());
                                                if (!p[9].trim().isEmpty()) {
                                                    String warnaEkstra = p[9].trim().replaceAll("\\s*/\\s*", " otaba ");
                                                    sbUcapan.append(", ").append(warnaEkstra);
                                                }
                                                sbUcapan.append(".");
                                            }
                                            if (!unsurLengkap.isEmpty() && !unsurLengkap.equals("-")) {
                                                sbUcapan.append(" Unsur alam samangken ").append(unsurLengkap).append(".");
                                            }
                                        }

                                        String teksFonetik = sbUcapan.toString()
                                            .replaceAll("(?i)\\bbeccè’|\\bbecce’", "bec cek")
                                            .replaceAll("(?i)\\bseddhâng|\\bseddheng", "sed deng")
                                            .replaceAll("(?i)\\bcelleng", "cel leng")
                                            .replaceAll("(?i)\\bjhubâ’|\\bjhuba’", "jubek")
                                            .replaceAll("(?i)\\bjhâuwi", "jauwi")
                                            .replaceAll("(?i)\\bbhârna", "barna")
                                            .replaceAll("(?i)\\bkalambhi", "kalambi")
                                            .replaceAll("(?i)\\botabâ", "otaba")
                                            .replaceAll("(?i)\\bsamangkèn", "samangken")
                                            .replaceAll("(?i)\\blao’", "laok")
                                            .replaceAll("(?i)\\bdâjâ", "daja")
                                            .replaceAll("(?i)\\bbârâ’", "barak")
                                            .replaceAll("(?i)\\btèmor", "temor")
                                            .replaceAll("(?i)\\bpotè", "pote")
                                            .replaceAll("(?i)\\bkonèng", "koneng")
                                            .replaceAll("(?i)\\bmèra", "mera")
                                            .replaceAll("(?i)\\bbhiru", "biru")
                                            .replaceAll("[èéê]", "e")
                                            .replaceAll("[â]", "a")
                                            .replaceAll("(?i)bh", "b")
                                            .replaceAll("(?i)jh", "j")
                                            .replaceAll("(?i)dh", "d")
                                            .replaceAll("(?i)gh", "g")
                                            .replaceAll("[’']", "k");

                                        PengumumanBandaraHelper.putarPengumuman(this, teksFonetik, pengingatVolume);
                                    }
                                }
                            }

                            int detikSelesai = mntSelesai * 60;
                            int sisaBlokDtk  = (detikSelesai - totalDetikLokal + 86400) % 86400;
                            String sisaBlokStr = String.format(
                                Locale.US, "Karè %02d:%02d:%02d",
                                sisaBlokDtk / 3600, (sisaBlokDtk % 3600) / 60, sisaBlokDtk % 60
                            );

                            String barisAkhirBln = (p.length >= 12 && !p[11].trim().isEmpty()) ? (p[11].trim() + "\\n") : "";
                            String barisUnsur    = (p.length >= 13 && !p[12].trim().isEmpty()) ? ("🌿 Unsur Alam: " + p[12].trim() + "\\n") : "";
                            String ikonSkor      = (skor >= 85) ? "🟢" : (skor >= 75 ? "🔵" : (skor >= 50 ? "🟡" : "🔴"));
                            String barisSholatNative = ambilDaftarSholatAktif(namaTarget) + "\\n";

                            isiFinal = barisSholatNative +
                                    ikonSkor + " " + skor + "% " + p[3] + " ⏱️" + sisaBlokStr + "\\n" +
                                    "📅" + p[4] + ", " + p[5] + " 🕑" + teksIstiwak + " WIS\\n" +
                                    barisAkhirBln +
                                    "🧭 Saè: " + p[6] + " • Jhâuwi: " + p[7] + "\\n" +
                                    "👕 Bhârna: " + p[8] + " (" + p[9] + ")\\n" +
                                    barisUnsur +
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
            .setCategory(Notification.CATEGORY_SERVICE)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setContentIntent(pi);

        if (sedangBunyi || PengumumanBandaraHelper.sedangPengumuman) {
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
            try {
                NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
                if (nm != null) nm.notify(9915, buatNotifikasi());
            } catch (Exception ignored) {}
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

# 5. Tulis BootReceiver.java
boot_java = """package net.barokaallah.sembilannaga;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent != null && intent.getAction() != null) {
            String act = intent.getAction();
            if (Intent.ACTION_BOOT_COMPLETED.equals(act) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(act)) {
                Intent srvIntent = new Intent(context, RealtimeNotifService.class);
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        context.startForegroundService(srvIntent);
                    } else {
                        context.startService(srvIntent);
                    }
                } catch (Exception ignored) {}
            }
        }
    }
}
"""

with open(os.path.join(pkg, "BootReceiver.java"), "w", encoding="utf-8") as f:
    f.write(boot_java)

# 6. Tulis MainActivity.java (Dilengkapi User-Agent GitHub API & In-App Updater APK)
main_java = """package net.barokaallah.sembilannaga;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.Settings;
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
        RealtimeNotifService.muatPrefs(this);
        PengumumanBandaraHelper.init(this);

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                getWindow().setStatusBarColor(android.graphics.Color.parseColor("#00595c"));
                getWindow().setNavigationBarColor(android.graphics.Color.parseColor("#00595c"));
            }
        } catch (Exception ignored) {}

        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void syncData(int koreksiDetik, String jadwalStr, String templateJudul, String templateIsi, String blokStr, int mntSholawat, int volAdzan, int volBlok) {
                    RealtimeNotifService.koreksiIstiwakDetik = koreksiDetik;
                    RealtimeNotifService.menitSholawat = mntSholawat;
                    RealtimeNotifService.persenVolAdzan = volAdzan;
                    if (jadwalStr != null && !jadwalStr.isEmpty()) RealtimeNotifService.daftarJadwal = jadwalStr;
                    if (templateJudul != null && !templateJudul.isEmpty()) RealtimeNotifService.templateJudul = templateJudul;
                    if (templateIsi != null && !templateIsi.isEmpty()) RealtimeNotifService.templateIsi = templateIsi;
                    if (blokStr != null && !blokStr.isEmpty()) RealtimeNotifService.daftarBlok = blokStr;
                    RealtimeNotifService.simpanPrefs(MainActivity.this);
                }

                @JavascriptInterface
                public void syncPengingatNative(int menitSebelum, int volume, String daftarItemStr, boolean sertakanTigaUnsur) {
                    RealtimeNotifService.pengingatMenitSebelum = menitSebelum;
                    RealtimeNotifService.pengingatVolume = volume;
                    RealtimeNotifService.pengingatSertakanTigaUnsur = sertakanTigaUnsur;
                    if (daftarItemStr != null) RealtimeNotifService.pengingatDaftarItem = daftarItemStr;
                    RealtimeNotifService.simpanPrefs(MainActivity.this);
                }

                @JavascriptInterface
                public void putarPengumumanNative(String teks, int volume) {
                    PengumumanBandaraHelper.putarPengumuman(MainActivity.this, teks, volume);
                }

                @JavascriptInterface
                public void stopPengumumanNative() {
                    PengumumanBandaraHelper.stopSemua();
                }

                @JavascriptInterface
                public void mulaiService() { jalankanLayanan(); }

                @JavascriptInterface
                public void stopService() {
                    try {
                        MainActivity.this.stopService(new Intent(MainActivity.this, RealtimeNotifService.class));
                    } catch (Exception ignored) {}
                }

                @JavascriptInterface
                public void stopAudioNative() {
                    RealtimeNotifService.stopAudio();
                    try {
                        Intent stopIntent = new Intent(MainActivity.this, RealtimeNotifService.class);
                        stopIntent.setAction("STOP_AUDIO");
                        startService(stopIntent);
                    } catch (Exception ignored) {}
                }

                @JavascriptInterface
                public void tesAudioNative(String jenis) {
                    if (RealtimeNotifService.instance != null) {
                        RealtimeNotifService.instance.putarAudioRaw(jenis);
                    }
                }

                @JavascriptInterface
                public void downloadDanInstallAPK(String urlApk, String namaVersi) {
                    AppUpdaterHelper.mulaiDownloadDanInstall(MainActivity.this, urlApk, namaVersi);
                }

                @JavascriptInterface
                public void bukaBrowser(String urlStr) {
                    try {
                        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(urlStr));
                        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(i);
                    } catch (Exception ignored) {}
                }

                @JavascriptInterface
                public String ambilJsonPusat(String urlStr) {
                    try {
                        java.net.URL url = new java.net.URL(urlStr);
                        java.net.HttpURLConnection conn = (java.net.HttpURLConnection) url.openConnection();
                        conn.setRequestMethod("GET");
                        conn.setRequestProperty("User-Agent", "9Naghah-Android-App");
                        conn.setRequestProperty("Accept", "application/vnd.github+json, application/json");
                        conn.setInstanceFollowRedirects(true);
                        conn.setConnectTimeout(8000);
                        conn.setReadTimeout(8000);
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
        } else {
            jalankanLayanan();
            mintaBebasOptimasiBaterai();
        }
    }

    private void mintaBebasOptimasiBaterai() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            try {
                PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
                if (pm != null && !pm.isIgnoringBatteryOptimizations(getPackageName())) {
                    Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                    intent.setData(Uri.parse("package:" + getPackageName()));
                    if (intent.resolveActivity(getPackageManager()) != null) {
                        startActivity(intent);
                    }
                }
            } catch (Exception ignored) {}
        }
    }

    private void jalankanLayanan() {
        Intent i = new Intent(this, RealtimeNotifService.class);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                startForegroundService(i);
            } else {
                startService(i);
            }
        } catch (Exception ignored) {}
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == 101) {
            jalankanLayanan();
            mintaBebasOptimasiBaterai();
        }
    }
}
"""

with open(os.path.join(pkg, "MainActivity.java"), "w", encoding="utf-8") as f:
    f.write(main_java)

# 7. Tulis AlarmAlertActivity.java
alert_java = """package net.barokaallah.sembilannaga;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;

public class AlarmAlertActivity extends Activity {
    public static AlarmAlertActivity instance = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        instance = this;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED |
                WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON |
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
            );
        }

        new AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Light_Dialog_Alert)
            .setMessage("Ambuwâghi Notif Panikâ?")
            .setCancelable(false)
            .setPositiveButton("Engghi", (dialog, which) -> {
                RealtimeNotifService.stopAudio();
                try {
                    Intent stopIntent = new Intent(this, RealtimeNotifService.class);
                    stopIntent.setAction("STOP_AUDIO");
                    startService(stopIntent);
                } catch (Exception ignored) {}
                finish();
            })
            .setNegativeButton("Bunten", (dialog, which) -> finish())
            .show();
    }

    @Override
    protected void onDestroy() {
        instance = null;
        super.onDestroy();
    }
}
"""

with open(os.path.join(pkg, "AlarmAlertActivity.java"), "w", encoding="utf-8") as f:
    f.write(alert_java)

# 8. Pastikan res/xml/file_paths.xml mendukung folder Download untuk FileProvider APK
xml_dir = "android/app/src/main/res/xml"
os.makedirs(xml_dir, exist_ok=True)
fp_path = os.path.join(xml_dir, "file_paths.xml")
ns_android = "http" + "://android.com"
fp_xml = f"""<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="{ns_android}">
    <external-files-path name="my_downloads" path="Download/" />
    <external-path name="my_images" path="." />
    <cache-path name="my_cache_images" path="." />
</paths>
"""
with open(fp_path, "w", encoding="utf-8") as f:
    f.write(fp_xml)

# 9. Perbarui AndroidManifest.xml (Ambil namespace asli & bersihkan tag rusak)
m_path = "android/app/src/main/AndroidManifest.xml"
with open(m_path, "r", encoding="utf-8") as f:
    raw_xml = f.read()

ns_match = re.search(r'xmlns:android="([^"]+)"', raw_xml)
ANDROID_NS = ns_match.group(1) if ns_match else ns_android
ET.register_namespace("android", ANDROID_NS)

tree = ET.parse(m_path)
root = tree.getroot()

def a(attr_name):
    return f"{{{ANDROID_NS}}}{attr_name}"

for tag_rusak in ["uses-permission", "queries"]:
    for el in list(root.findall(tag_rusak)):
        if tag_rusak == "uses-permission" and el.get(a("name")) is None:
            root.remove(el)
        elif tag_rusak == "queries":
            for act in el.findall("./intent/action"):
                if act.get(a("name")) is None:
                    root.remove(el)
                    break

app_el = root.find("application")
for tag_app in ["service", "receiver"]:
    for el in list(app_el.findall(tag_app)):
        nm = el.get(a("name"))
        if nm is None or nm in (".RealtimeNotifService", ".BootReceiver"):
            app_el.remove(el)

daftar_izin = [
    "android.permission.INTERNET",
    "android.permission.ACCESS_COARSE_LOCATION",
    "android.permission.ACCESS_FINE_LOCATION",
    "android.permission.FOREGROUND_SERVICE",
    "android.permission.FOREGROUND_SERVICE_SPECIAL_USE",
    "android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK",
    "android.permission.POST_NOTIFICATIONS",
    "android.permission.MODIFY_AUDIO_SETTINGS",
    "android.permission.RECEIVE_BOOT_COMPLETED",
    "android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS",
    "android.permission.REQUEST_INSTALL_PACKAGES",
]

izin_ada = {el.get(a("name")) for el in root.findall("uses-permission")}
for izin in daftar_izin:
    if izin not in izin_ada:
        el_perm = ET.Element("uses-permission", {a("name"): izin})
        root.insert(0, el_perm)

tts_ada = any(
    act.get(a("name")) == "android.intent.action.TTS_SERVICE"
    for act in root.findall("./queries/intent/action")
)
if not tts_ada:
    q_el = root.find("queries")
    if q_el is None:
        q_el = ET.SubElement(root, "queries")
    int_el = ET.SubElement(q_el, "intent")
    ET.SubElement(int_el, "action", {a("name"): "android.intent.action.TTS_SERVICE"})

srv_el = ET.SubElement(app_el, "service", {
    a("name"): ".RealtimeNotifService",
    a("enabled"): "true",
    a("exported"): "false",
    a("foregroundServiceType"): "specialUse|mediaPlayback",
})
ET.SubElement(srv_el, "property", {
    a("name"): "android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE",
    a("value"): "Realtime Islamic prayer schedule, Istiwak clock countdown, and audio alert",
})

rcv_el = ET.SubElement(app_el, "receiver", {
    a("name"): ".BootReceiver",
    a("enabled"): "true",
    a("exported"): "true",
})
if_el = ET.SubElement(rcv_el, "intent-filter")
ET.SubElement(if_el, "action", {a("name"): "android.intent.action.BOOT_COMPLETED"})
ET.SubElement(if_el, "action", {a("name"): "android.intent.action.MY_PACKAGE_REPLACED"})

ET.indent(tree, space="    ")
tree.write(m_path, encoding="utf-8", xml_declaration=True)

print("Konfigurasi native lengkap berhasil diterapkan!")
