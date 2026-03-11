const cart = {
    items: [
        { id: 1, name: "Mobile Phone", price: 12999, quantity: 1 },
        { id: 2, name: "AirPods", price: 10999, quantity: 1 },
        { id: 3, name: "Charger", price: 499, quantity: 1 },
        { id: 4, name: "Cable", price: 299, quantity: 1 }
    ],

    addItem: function(id, name, price, quantity) {
        const existingItem = this.items.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ id, name, price, quantity });
        }
    },

    removeItem: function(id,  quantity) {
        const existingItem = this.items.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity -= quantity;
            if (existingItem.quantity <= 0) {
                this.items = this.items.filter(item => item.id !== id);
            }
        }
    },

    getTotal: function() {
        return this.items.reduce(
            (total, item) => total + (item.price * item.quantity),
            0
        );
    },

    getOrderSummary: function() {
        return this.items.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            subtotal: item.price * item.quantity
        }));
    },

    clearCart: function() {
        this.items = [];
    }
};


console.log("Initial Cart:", cart.getOrderSummary());


cart.addItem(1, "Mobile Phone", 12999, 1);
cart.addItem(2, "AirPods", 10999, 1);
cart.addItem(3, "Charger", 499, 1);
cart.addItem(5, "laptoop", 579999, 1);
cart.addItemO(7, "books", 99,1);

cart.removeItem(1, 1);
cart.removeItem(2, 2);

console.log("Final Order Summary:", cart.getOrderSummary());
console.log("Total Amount:", cart.getTotal());
console.log("Order Placed Successfully");
