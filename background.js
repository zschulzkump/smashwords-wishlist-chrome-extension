function sendNotification(message, title = "Smashwords Wishlist") {
    chrome.notifications.create({
        iconUrl: "icons/smashwords-icon-48.png",
        message: message,
        title: title,
        type: "basic"

    }, function(notificationID) {
        setTimeout(function() {
            chrome.notifications.clear(notificationID);
        }, 5000);
    });
}