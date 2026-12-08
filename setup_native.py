import os

pkg = "android/app/src/main/java/net/barokaallah/sembilannaga"
os.makedirs(pkg, exist_ok=True)

srv_java = """package net.barokaallah.sembilannaga;

import android.app.*;
import android.content.Intent;
import android.os.*;

public class RealtimeNotifService extends Service {
    public static String judulNotif = "9Naga — BarokaAllah";
    public static String isiNotif = "Nyiapaghi petongan bakto Istiwak...";
    private Handler handler = new Handler(Looper.getMainLooper());
    private Runnable ticker;

    @Override
    public void onCreate() {
        super.onCreate();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel ch = new NotificationChannel("9naga_native_ch", "Jam Istiwak Real-Time", NotificationManager.IMPORTANCE_LOW);
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(ch);
        }
        Notification notif = buatNotifikasi();
        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(9915, notif, 1073741824);
        } else {
            startForeground(9915, notif);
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

    private Notification buatNotifikasi() {
        Intent intent = new Intent(this, MainActivity.class);
        PendingIntent pi = PendingIntent.getActivity(this, 0, intent, PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            ? new Notification.Builder(this, "9naga_native_ch")
            : new Notification.Builder(this);
        return b.setContentTitle(judulNotif)
            .setContentText(isiNotif)
            .setStyle(new Notification.BigTextStyle().bigText(isiNotif))
            .setSmallIcon(R.drawable.ic_stat_9naga)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setContentIntent(pi)
            .build();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) { return START_STICKY; }

    @Override
    public void onDestroy() {
        handler.removeCallbacks(ticker);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}
"""

with open(os.path.join(pkg, "RealtimeNotifService.java"), "w") as f:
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

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void updateNotif(String judul, String isi) {
                    RealtimeNotifService.judulNotif = judul;
                    RealtimeNotifService.isiNotif = isi;
                }
                @JavascriptInterface
                public void mulaiService() { jalankanLayanan(); }
                @JavascriptInterface
                public void stopService() {
                    stopService(new Intent(MainActivity.this, RealtimeNotifService.class));
                }
            }, "Android9Naga");
        }
        if (Build.VERSION.SDK_INT >= 33) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.POST_NOTIFICATIONS}, 101);
            } else {
                jalankanLayanan();
            }
        } else {
            jalankanLayanan();
        }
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
        if (requestCode == 101 && grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
            jalankanLayanan();
        }
    }
}
"""

with open(os.path.join(pkg, "MainActivity.java"), "w") as f:
    f.write(main_java)

m_path = "android/app/src/main/AndroidManifest.xml"
with open(m_path, "r") as f:
    m = f.read()

perms = '''<uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_SPECIAL_USE" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />'''
m = m.replace('<uses-permission android:name="android.permission.INTERNET" />', perms, 1)

srv = '''    <service android:name=".RealtimeNotifService" android:foregroundServiceType="specialUse" android:exported="false">
        <property android:name="android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE" android:value="Real-time prayer and Istiwak time display" />
    </service>
</application>'''
m = m.replace("</application>", srv, 1)

with open(m_path, "w") as f:
    f.write(m)

print("Sukses konfigurasi native Android!")
