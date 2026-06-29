self.addEventListener("push", (event) => {
    event.waitUntil(
      self.registration.showNotification("POPCORN", {
        body: "Your food is on the way!",
        icon: "images/icon.png",
      })
    );
  });  