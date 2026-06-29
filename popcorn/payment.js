function payNow() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    const amount = cart.reduce((sum, i) => sum + i.price, 0);
  
    // Simulated Payment Process
    alert(`Payment Successful! You paid ₹${amount}`);
  
    // Clear cart and redirect
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  }