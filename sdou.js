// Sécurisation de la page contre l'inspection et le clic droit
document.addEventListener('DOMContentLoaded', function() {
    // Sécurité renforcée : gestion centralisée des touches interdites et anti-spam
    const forbiddenCombos = [
        { test: e => e.key === 'F12' || e.keyCode === 123 },
        { test: e => e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C') },
        { test: e => e.ctrlKey && e.key.toLowerCase() === 'u' },
        { test: e => e.ctrlKey && e.key.toLowerCase() === 's' },
    ];
    let keyAttemptCount = 0;
    let lastKeyTime = 0;
    const KEY_ATTEMPT_LIMIT = 3;
    const KEY_ATTEMPT_WINDOW = 2000; // ms

    function isForbiddenKey(e) {
        return forbiddenCombos.some(combo => combo.test(e));
    }

    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        alert('Action non autorisée ! Cette tentative a été enregistrée.');
        console.log('%c⚠️ ATTENTION ⚠️\n\Faites attention à vous !\nVotre action a été enregistrée et signalée.', 'color: red; font-size: 16px; font-weight: bold;');
        sendAlertEmail('Clic droit détecté');
        return false;
    });

    document.addEventListener('keydown', function(e) {
        if (isForbiddenKey(e)) {
            e.preventDefault();
            const now = Date.now();
            if (now - lastKeyTime < KEY_ATTEMPT_WINDOW) {
                keyAttemptCount++;
            } else {
                keyAttemptCount = 1;
            }
            lastKeyTime = now;
            if (keyAttemptCount >= KEY_ATTEMPT_LIMIT) {
                triggerProtection();
                keyAttemptCount = 0;
            } else {
                alert('Action non autorisée !');
            }
            return false;
        }
    }, true); // capture phase pour bloquer avant d'autres handlers
    
    // Protection contre l'ouverture des outils de développement
    function triggerProtection() {
        alert('Accès aux outils de développement bloqué ! Cette tentative a été signalée.');
        console.log('%c⚠️ ATTENTION ⚠️\n\Faites attention à vous !\nVotre action a été enregistrée et signalée.', 'color: red; font-size: 16px; font-weight: bold;');
        sendAlertEmail('Tentative d\'accès aux outils de développement');
        
        // Redirection ou autre action dissuasive
        window.location.href = 'about:blank';
    }
    
    // Détection de l'ouverture de la console
    let consoleOpen = false;
    
    setInterval(function() {
        if (!consoleOpen) {
            // Vérifier si la console est ouverte
            const before = new Date().getTime();
            debugger;
            const after = new Date().getTime();
            
            if (after - before > 100) {
                consoleOpen = true;
                console.log('%c⚠️ ATTENTION ⚠️\n\Faites attention à vous !\nVotre action a été enregistrée et signalée.', 'color: red; font-size: 16px; font-weight: bold;');
                sendAlertEmail('Console ouverte détectée');
            }
        }
    }, 1000);
    
    // Fonction pour envoyer une alerte par email (simulée)
    function sendAlertEmail(action) {
        // En production, vous utiliseriez un service backend pour envoyer un vrai email
        console.log(`Alerte de sécurité: ${action} - Email envoyé à sdbsntech@gmail.com`);
        
        // Simulation d'envoi d'email (à remplacer par un appel API réel)
        const emailData = {
            to: 'sdbsntech@gmail.com',
            subject: `Alerte Sécurité - ${action}`,
            message: `Tentative de ${action} détectée sur la page. 
                     IP: ${getUserIP()}, 
                     Navigateur: ${navigator.userAgent},
                     Date: ${new Date().toLocaleString()}`
        };
        
        // Ici, vous intégreriez un service d'envoi d'email comme EmailJS, SendGrid, etc.
        // Pour l'exemple, on simule juste l'envoi
        simulateEmailSending(emailData);
    }
    
    // Simulation d'envoi d'email
    function simulateEmailSending(data) {
        // En production, remplacez ceci par un vrai service d'envoi d'email
        fetch('https://api.example.com/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .catch(error => {
            console.log('Simulation d\'envoi d\'email de sécurité');
        });
    }
    
    // Fonction pour obtenir l'IP de l'utilisateur (approximative)
    function getUserIP() {
        // Cette méthode ne fonctionne que si vous utilisez un service tiers
        return 'IP non disponible sans service externe';
    }
    
    // (Suppression : déjà géré par la logique centralisée plus haut)
    
    // Empêcher la sortie de la page plein écran (méthode de contournement courante)
    document.addEventListener('fullscreenchange', function() {
        if (!document.fullscreenElement) {
            console.log('%c⚠️ ATTENTION ⚠️\n\Faites attention à vous !\nTentative de contournement détectée.', 'color: red; font-size: 16px; font-weight: bold;');
        }
    });
});

// Protection même si le DOM n'est pas complètement chargé
// (Suppression : déjà géré par la logique centralisée plus haut)

// Protection contre le débogage
(function() {
    function blockDevTools() {
        // Empêcher l'ouverture des outils développeurs
        const devtools = function() {};
        devtools.toString = function() {
            triggerProtection();
            return '';
        };
        console.log('%c', devtools);
    }
    
    setInterval(blockDevTools, 1000);
})();