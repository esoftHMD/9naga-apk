import os
import shutil

# Sesuaikan nama package & folder proyek Anda jika berbeda
PKG_NAME   = "com.sangganaga.hisabmadura"
PKG_PATH   = PKG_NAME.replace(".", "/")
BASE_DIR   = "android"
WWW_DIR    = "www"

APP_MAIN   = os.path.join(BASE_DIR, "app", "src", "main")
JAVA_DIR   = os.path.join(APP_MAIN, "java", PKG_PATH)
RAW_DIR    = os.path.join(APP_MAIN, "res", "raw")
ASSETS_DIR = os.path.join(APP_MAIN, "assets", "public")

def siapkan_direktori():
    os.makedirs(JAVA_DIR, exist_ok=True)
    os.makedirs(RAW_DIR, exist_ok=True)
    os.makedirs(ASSETS_DIR, exist_ok=True)
    print("[1/4] Direktori proyek Android siap.")

def salin_aset_dari_www():
    if os.path.exists(WWW_DIR):
        for item in os.listdir(WWW_DIR):
            s = os.path.join(WWW_DIR, item)
            d = os.path.join(ASSETS_DIR, item)
            if os.path.isdir(s):
                shutil.copytree(s, d, dirs_exist_ok=True)
            else:
                shutil.copy2(s, d)

    daftar_audio = ["sholawat.mp3", "adzan.mp3", "istimewa.mp3", "nengneng.mp3"]
    for aud in daftar_audio:
        sumber = os.path.join(WWW_DIR, aud)
        if os.path.exists(sumber):
            shutil.copy2(sumber, os.path.join(RAW_DIR, aud.lower()))
            print(f"  [+] Berhasil menyalin {aud} ke res/raw/")
    print("[2/4] Penyalinan aset web & audio selesai.")

def tulis_hisab_service():
    kode_service = f"""package {PKG_NAME}

import android.app.*
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.os.*
import androidx.core.app.NotificationCompat
import java.util.*

class HisabForegroundService : Service() {{

    private val CHANNEL_ID = "9naga_hisab_live_v2"
    private val NOTIF_ID = 9001
    private val handler = Handler(Looper.getMainLooper())

    private var koreksiIstiwakDetik: Int = 0
    private var jadwalSholatList: List<Pair<String, Int>> = emptyList()
    private var templateJudul: String = "Hisab Madura 9 Naga"
    private var templateIsi: String = "Ngalakonè bâkto..."

    private var mediaPlayerUtama: MediaPlayer? = null
    private var mediaPlayerBlok: MediaPlayer? = null
    private var kunciAudioTerakhir: String = ""

    private val tickerRunnable = object : Runnable {{
        override fun run() {{
            updateNotifikasiLive()
            handler.postDelayed(this, 1000L)
        }}
    }}

    override fun onCreate() {{
        super.onCreate()
        buatNotificationChannel()
        val notifAwal = bangunNotifikasi("Hisab Madura 9 Naga", "Nyiapaghi bâkto...")
        try {{
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {{
                startForeground(NOTIF_ID, notifAwal, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK)
            }} else {{
                startForeground(NOTIF_ID, notifAwal)
            }}
        }} catch (e: Exception) {{
            startForeground(NOTIF_ID, notifAwal)
        }}
        handler.post(tickerRunnable)
    }}

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {{
        when (intent?.action) {{
            "ACTION_SYNC" -> {{
                koreksiIstiwakDetik = intent.getIntExtra("KOREKSI_DETIK", 0)
                templateJudul = intent.getStringExtra("JUDUL") ?: templateJudul
                templateIsi = intent.getStringExtra("ISI") ?: templateIsi
                val jadwalRaw = intent.getStringExtra("JADWAL_SHOLAT") ?: ""
                jadwalSholatList = parseJadwal(jadwalRaw)
                updateNotifikasiLive()
            }}
            "ACTION_PLAY_BLOK" -> {{
                val jenis = intent.getStringExtra("JENIS_AUDIO") ?: ""
                putarAudioBlok(jenis)
            }}
            "ACTION_TES_AUDIO" -> {{
                val jenis = intent.getStringExtra("JENIS_AUDIO") ?: "sholawat"
                putarAudioUtama(jenis, "TES_" + System.currentTimeMillis())
            }}
            "ACTION_STOP_AUDIO" -> {{
                stopSemuaAudio()
            }}
            "ACTION_STOP_SERVICE" -> {{
                stopSemuaAudio()
                handler.removeCallbacks(tickerRunnable)
                stopForeground(STOP_FOREGROUND_REMOVE)
                stopSelf()
            }}
        }}
        return START_STICKY
    }}

    private fun parseJadwal(raw: String): List<Pair<String, Int>> {{
        if (raw.isBlank()) return emptyList()
        return raw.split(",").mapNotNull {{ item ->
            val parts = item.split(":")
            if (parts.size == 2) {{
                val mnt = parts[1].toIntOrNull()
                if (mnt != null) Pair(parts[0], mnt) else null
            }} else null
        }}
    }}

    private fun updateNotifikasiLive() {{
        val cal = Calendar.getInstance()
        val jam = cal.get(Calendar.HOUR_OF_DAY)
        val mnt = cal.get(Calendar.MINUTE)
        val dtk = cal.get(Calendar.SECOND)
        val tglKey = "${{cal.get(Calendar.YEAR)}}-${{cal.get(Calendar.MONTH) + 1}}-${{cal.get(Calendar.DAY_OF_MONTH)}}"

        val totalDetikLokal = (jam * 3600) + (mnt * 60) + dtk
        val totalDetikIstiwak = (((totalDetikLokal + koreksiIstiwakDetik - 43200) % 86400) + 86400) % 86400

        val jamIst24 = totalDetikIstiwak / 3600
        val jamIst12 = if (jamIst24 % 12 == 0) 12 else jamIst24 % 12
        val mntIst = (totalDetikIstiwak % 3600) / 60
        val dtkIst = totalDetikIstiwak % 60
        val teksIstiwak = String.format(Locale.US, "%02d:%02d:%02d", jamIst12, mntIst, dtkIst)

        var namaTarget = "Sholat"
        var jamTargetStr = "--:--"
        var sisaDetik = 0

        if (jadwalSholatList.isNotEmpty()) {{
            val next = jadwalSholatList.firstOrNull {{ (it.second * 60) > totalDetikLokal }}
            if (next != null) {{
                namaTarget = next.first
                jamTargetStr = String.format(Locale.US, "%02d:%02d", next.second / 60, next.second % 60)
                sisaDetik = (next.second * 60) - totalDetikLokal
            }} else {{
                val besok = jadwalSholatList.first()
                namaTarget = besok.first
                jamTargetStr = String.format(Locale.US, "%02d:%02d", besok.second / 60, besok.second % 60)
                sisaDetik = (86400 - totalDetikLokal) + (besok.second * 60)
            }}

            val wajibAdzan = setOf("Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya")
            val wajibSholawat = setOf("Subuh", "Thuluk", "Dzuhur", "Ashar", "Maghrib", "Isya")

            if (sisaDetik == 21 * 60 && wajibSholawat.contains(namaTarget)) {{
                putarAudioUtama("sholawat", "$tglKey|$namaTarget|sholawat")
            }} else if (sisaDetik == 0 && wajibAdzan.contains(namaTarget)) {{
                putarAudioUtama("adzan", "$tglKey|$namaTarget|adzan")
            }}
        }}

        val teksCountdown = String.format(
            Locale.US, "%02d:%02d:%02d",
            sisaDetik / 3600, (sisaDetik % 3600) / 60, sisaDetik % 60
        )

        val judulFinal = templateJudul
            .replace("{{{{SHOLAT}}}}", namaTarget)
            .replace("{{{{JAM_SHOLAT}}}}", jamTargetStr)
            .replace("{{{{COUNTDOWN}}}}", teksCountdown)

        val isiFinal = templateIsi.replace("{{{{ISTIWAK}}}}", teksIstiwak)

        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(NOTIF_ID, bangunNotifikasi(judulFinal, isiFinal))
    }}

    private fun putarAudioUtama(jenis: String, kunciUnik: String) {{
        if (kunciAudioTerakhir == kunciUnik) return
        kunciAudioTerakhir = kunciUnik

        try {{
            mediaPlayerUtama?.stop()
            mediaPlayerUtama?.release()
            mediaPlayerUtama = null

            val resId = if (jenis == "adzan") R.raw.adzan else R.raw.sholawat
            mediaPlayerUtama = MediaPlayer.create(this, resId)?.apply {{
                setAudioAttributes(
                    AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build()
                )
                setVolume(0.41f, 0.41f)
                setOnCompletionListener {{ mp ->
                    mp.release()
                    mediaPlayerUtama = null
                }}
                start()
            }}
        }} catch (e: Exception) {{
            e.printStackTrace()
        }}
    }}

    private fun putarAudioBlok(jenis: String) {{
        try {{
            mediaPlayerBlok?.stop()
            mediaPlayerBlok?.release()
            mediaPlayerBlok = null

            val resId = when (jenis) {{
                "istimewa" -> R.raw.istimewa
                "nengneng" -> R.raw.nengneng
                else -> return
            }}

            mediaPlayerBlok = MediaPlayer.create(this, resId)?.apply {{
                setAudioAttributes(
                    AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_NOTIFICATION_EVENT)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build()
                )
                setVolume(0.75f, 0.75f)
                setOnCompletionListener {{ mp ->
                    mp.release()
                    mediaPlayerBlok = null
                }}
                start()
            }}
        }} catch (e: Exception) {{
            e.printStackTrace()
        }}
    }}

    private fun stopSemuaAudio() {{
        try {{
            mediaPlayerUtama?.stop()
            mediaPlayerUtama?.release()
            mediaPlayerUtama = null
        }} catch (_: Exception) {{}}

        try {{
            mediaPlayerBlok?.stop()
            mediaPlayerBlok?.release()
            mediaPlayerBlok = null
        }} catch (_: Exception) {{}}
    }}

    private fun bangunNotifikasi(judul: String, isi: String): Notification {{
        val openIntent = Intent(this, MainActivity::class.java)
        val pendingIntent = PendingIntent.getActivity(
            this, 0, openIntent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )

        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle(judul)
            .setContentText(isi.lines().firstOrNull() ?: isi)
            .setStyle(NotificationCompat.BigTextStyle().bigText(isi))
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentIntent(pendingIntent)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setCategory(NotificationCompat.CATEGORY_SERVICE)
            .build()
    }}

    private fun buatNotificationChannel() {{
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
            val channel = NotificationChannel(
                CHANNEL_ID, "Hisab Madura 9 Naga Live", NotificationManager.IMPORTANCE_DEFAULT
            ).apply {{
                setSound(null, null)
                enableVibration(false)
            }}
            val nm = getSystemService(NotificationManager::class.java)
            nm.createNotificationChannel(channel)
        }}
    }}

    override fun onBind(intent: Intent?): IBinder? = null
}}
"""
    with open(os.path.join(JAVA_DIR, "HisabForegroundService.kt"), "w", encoding="utf-8") as f:
        f.write(kode_service)
    print("[3/4] HisabForegroundService.kt diperbarui.")

def tulis_main_activity():
    kode_main = f"""package {PKG_NAME}

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import android.webkit.*
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.core.view.WindowCompat

class MainActivity : AppCompatActivity() {{

    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {{
        super.onCreate(savedInstanceState)

        supportActionBar?.hide()
        window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS)
        window.statusBarColor = Color.parseColor("#00595c")
        window.navigationBarColor = Color.parseColor("#00595c")
        WindowCompat.getInsetsController(window, window.decorView)?.apply {{
            isAppearanceLightStatusBars = false
            isAppearanceLightNavigationBars = false
        }}

        mintaIzinPenting()
        mulaiLayananNative()

        webView = WebView(this).apply {{
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.setGeolocationEnabled(true)
            settings.mediaPlaybackRequiresUserGesture = false
            settings.allowFileAccess = true

            webChromeClient = object : WebChromeClient() {{
                override fun onGeolocationPermissionsShowPrompt(
                    origin: String?,
                    callback: GeolocationPermissions.Callback?
                ) {{
                    callback?.invoke(origin, true, false)
                }}
            }}

            webViewClient = WebViewClient()
            addJavascriptInterface(WebAppInterface(this@MainActivity), "Android9Naga")
            loadUrl("file:///android_asset/public/index.html")
        }}

        setContentView(webView)
    }}

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {{
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 101) {{
            mulaiLayananNative()
        }}
    }}

    private fun mintaIzinPenting() {{
        val izinList = mutableListOf(
            Manifest.permission.ACCESS_FINE_LOCATION,
            Manifest.permission.ACCESS_COARSE_LOCATION
        )
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {{
            izinList.add(Manifest.permission.POST_NOTIFICATIONS)
        }}
        val belumDiizinkan = izinList.filter {{
            ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }}
        if (belumDiizinkan.isNotEmpty()) {{
            ActivityCompat.requestPermissions(this, belumDiizinkan.toTypedArray(), 101)
        }}
    }}

    private fun mulaiLayananNative() {{
        val intent = Intent(this, HisabForegroundService::class.java)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
            startForegroundService(intent)
        }} else {{
            startService(intent)
        }}
    }}

    class WebAppInterface(private val context: Context) {{

        @JavascriptInterface
        fun syncData(koreksiDetik: Int, jadwalStr: String, judul: String, isi: String) {{
            val intent = Intent(context, HisabForegroundService::class.java).apply {{
                action = "ACTION_SYNC"
                putExtra("KOREKSI_DETIK", koreksiDetik)
                putExtra("JADWAL_SHOLAT", jadwalStr)
                putExtra("JUDUL", judul)
                putExtra("ISI", isi)
            }}
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                context.startForegroundService(intent)
            }} else {{
                context.startService(intent)
            }}
        }}

        @JavascriptInterface
        fun putarAudioBlok(jenis: String) {{
            val intent = Intent(context, HisabForegroundService::class.java).apply {{
                action = "ACTION_PLAY_BLOK"
                putExtra("JENIS_AUDIO", jenis)
            }}
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                context.startForegroundService(intent)
            }} else {{
                context.startService(intent)
            }}
        }}

        @JavascriptInterface
        fun tesAudioNative(jenis: String) {{
            val intent = Intent(context, HisabForegroundService::class.java).apply {{
                action = "ACTION_TES_AUDIO"
                putExtra("JENIS_AUDIO", jenis)
            }}
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                context.startForegroundService(intent)
            }} else {{
                context.startService(intent)
            }}
        }}

        @JavascriptInterface
        fun stopAudioNative() {{
            val intent = Intent(context, HisabForegroundService::class.java).apply {{
                action = "ACTION_STOP_AUDIO"
            }}
            context.startService(intent)
        }}

        @JavascriptInterface
        fun mulaiService() {{
            val intent = Intent(context, HisabForegroundService::class.java)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                context.startForegroundService(intent)
            }} else {{
                context.startService(intent)
            }}
        }}

        @JavascriptInterface
        fun stopService() {{
            val intent = Intent(context, HisabForegroundService::class.java).apply {{
                action = "ACTION_STOP_SERVICE"
            }}
            context.startService(intent)
        }}
    }}
}}
"""
    with open(os.path.join(JAVA_DIR, "MainActivity.kt"), "w", encoding="utf-8") as f:
        f.write(kode_main)
    print("[4/4] MainActivity.kt diperbarui.")

if __name__ == "__main__":
    siapkan_direktori()
    salin_aset_dari_www()
    tulis_hisab_service()
    tulis_main_activity()
    print("\nSelesai! Silakan build APK Anda kembali.")
