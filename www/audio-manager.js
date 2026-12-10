// js/audio-manager.js
let audioTesWeb = null;
const audioSholawat = new Audio('sholawat.mp3');
const audioAdzan    = new Audio('adzan.mp3');

audioSholawat.volume = 0.41;
audioAdzan.volume    = 0.41;

audioSholawat.preload = 'auto';
audioAdzan.preload    = 'auto';

let setelanAudio = {
    menitSholawat: 21,
    volAdzan: 41,
    volBlok: 0
};

function muatSetelanAudio() {
    try {
        const raw = localStorage.getItem('9naga_setelan_audio');
        if (raw) {
            const data = JSON.parse(raw);
            if (typeof data.menitSholawat === 'number') setelanAudio.menitSholawat = data.menitSholawat;
            if (typeof data.volAdzan === 'number') setelanAudio.volAdzan = data.volAdzan;
        }
    } catch (e) {}

    const elMnt  = document.getElementById('input-menit-sholawat');
    const elVolA = document.getElementById('input-vol-adzan');

    if (elMnt)  elMnt.value  = setelanAudio.menitSholawat;
    if (elVolA) elVolA.value = setelanAudio.volAdzan;

    updateLabelVolume();
    terapkanVolumeWeb();
}

function updateLabelVolume() {
    const volA = document.getElementById('input-vol-adzan')?.value || 41;
    const lblA = document.getElementById('label-vol-adzan');
    if (lblA) lblA.textContent = `${volA}%`;
}

function terapkanVolumeWeb() {
    audioSholawat.volume = setelanAudio.volAdzan / 100;
    audioAdzan.volume    = setelanAudio.volAdzan / 100;
}

function simpanSetelanAudio() {
    let mnt  = parseInt(document.getElementById('input-menit-sholawat')?.value, 10);
    let volA = parseInt(document.getElementById('input-vol-adzan')?.value, 10);

    setelanAudio.menitSholawat = isNaN(mnt)  ? 21 : Math.max(0, Math.min(60, mnt));
    setelanAudio.volAdzan      = isNaN(volA) ? 41 : Math.max(0, Math.min(100, volA));
    setelanAudio.volBlok       = 0;

    localStorage.setItem('9naga_setelan_audio', JSON.stringify(setelanAudio));
    terapkanVolumeWeb();
    cekPerubahanWaktuNotif(true);
}

function stopAudioSholawat() {
    [audioSholawat, audioAdzan, audioTesWeb].forEach(aud => {
        try {
            if (aud) {
                aud.pause();
                aud.currentTime = 0;
            }
        } catch (e) {}
    });

    if (typeof stopPengumuman9Naga === 'function') {
        stopPengumuman9Naga();
    }

    try {
        if (typeof window.Android9Naga !== 'undefined' && window.Android9Naga !== null) {
            window.Android9Naga.stopAudioNative();
        }
    } catch (e) {}

    const btnStop = document.getElementById('btn-stop-sholawat');
    if (btnStop) btnStop.classList.add('d-none');
}

function tesSuaraNative(jenis) {
    stopAudioSholawat();
    if (typeof window.Android9Naga !== 'undefined' && window.Android9Naga !== null) {
        try {
            window.Android9Naga.tesAudioNative(jenis);
            const btnStop = document.getElementById('btn-stop-sholawat');
            if (btnStop) btnStop.classList.remove('d-none');
            return;
        } catch (e) {}
    }

    const file = (jenis === 'adzan') ? 'adzan.mp3' : 'sholawat.mp3';
    audioTesWeb = new Audio(file);
    audioTesWeb.volume = setelanAudio.volAdzan / 100;

    audioTesWeb.play().then(function() {
        const btnStop = document.getElementById('btn-stop-sholawat');
        if (btnStop) btnStop.classList.remove('d-none');
    }).catch(function() {
        alert("File " + file + " ta’ ètemmo otabâ èblokir browser.");
    });

    audioTesWeb.addEventListener('ended', function() {
        const btnStop = document.getElementById('btn-stop-sholawat');
        if (btnStop) btnStop.classList.add('d-none');
    });
}

[audioSholawat, audioAdzan].forEach(aud => {
    aud.addEventListener('play', function() {
        const btnStop = document.getElementById('btn-stop-sholawat');
        if (btnStop) btnStop.classList.remove('d-none');
    });
    aud.addEventListener('ended', function() {
        const btnStop = document.getElementById('btn-stop-sholawat');
        if (btnStop) btnStop.classList.add('d-none');
    });
});
