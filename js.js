const app = new Vue({
     el:'#app',
    data:{
       
        cartItems:[
           {
                 id: 1,
        name: 'cheeseBorg',
        options: ['Option 1', 'Option 2'],
        quantity: 1,
        price: 10.00
               
               
                
            },
            {
                 id: 2,
        name: 'onionBorg',
        options: ['Option 1', 'Option 2'],
        quantity: 1,
        price: 10.00
               
               
                
            }
            ],
            
            menuItems:[
    {
        id: 101,
        name: 'Cheeseburger',
        description: 'Juicy beef patty with melted cheese, lettuce, and tomato.',
        basePrice: 12.99,
        amount: 0,
        img: '24FD-COOKING101-BURGERS-6-pgwc-superJumbo.webp',
        options: [
            {name: 'Extra Cheese', price: 1.00},
            {name: 'Add Bacon', price: 2.00},
            {name: 'Add Avocado', price: 1.50}
        ],
        selectedOptions: []
    },
    {
        id: 102,
        name: 'Onion Rings Burger',
        description: 'Crispy onion rings atop a classic burger with special sauce.',
        basePrice: 14.99,
        amount: 0,
         img: '25473-the-perfect-basic-burger-DDMFS-4x3-56eaba3833fd4a26a82755bcd0be0c54.webp',
         options: [
             {name: 'Extra Cheese', price: 1.00},
             {name: 'Add Bacon', price: 2.00},
             {name: 'Add Avocado', price: 1.50}
         ],
         selectedOptions: []
    },
    {
        id: 103,
        name: 'Veggie Burger',
        description: 'Plant-based patty with avocado, sprouts, and vegan mayo.',
        basePrice: 11.49,
        amount: 0,
        img: 'easy-vegan-black-bean-veggie-burgers-3377008-hero-05-f7c0f0d9865e48b6be52a4c76ee22438.jpg',
        options: [
            {name: 'Extra Avocado', price: 1.50},
            {name: 'Add Cheese', price: 1.00},
            {name: 'Add Bacon', price: 2.00}
        ],
        selectedOptions: []
    },
    {
        id: 104,
        name: 'BBQ Bacon Burger',
        description: 'Smoky BBQ sauce, crispy bacon, and cheddar cheese.',
        basePrice: 15.99,
        amount: 0,
        img: 'Double_BBQ_Cheddar_Burger14_Hero.jpg',
        options: [
            {name: 'Extra Bacon', price: 2.00},
            {name: 'Add Avocado', price: 1.50},
            {name: 'Extra Cheese', price: 1.00}
        ],
        selectedOptions: []
    },
    {
        id: 105,
        name: 'Mushroom Swiss Burger',
        description: 'Sautéed mushrooms and Swiss cheese on a toasted bun.',
        basePrice: 13.49,
        amount: 0,
        img: 'mushrooom.jpg',
        options: [
            {name: 'Extra Mushrooms', price: 1.50},
            {name: 'Add Bacon', price: 2.00},
            {name: 'Add Avocado', price: 1.50}
        ],
        selectedOptions: []
    }
],
couponCode: '',
appliedCoupon: null,
couponMessage: ''
            
    },
    computed:{
        
        cartSubtotal(){
            let total=0;
            for (let i = 0; i<this.menuItems.length; i++){
                let addonPrice = this.menuItems[i].selectedOptions.reduce((sum, optName) => {
                    let opt = this.menuItems[i].options.find(o => o.name === optName);
                    return sum + (opt ? opt.price : 0);
                }, 0);
                total += (this.menuItems[i].basePrice + addonPrice) * this.menuItems[i].amount;
            }
            return total;
        },
        
        discountAmount(){
            if(!this.appliedCoupon) return 0;
            if(this.appliedCoupon === 'SAVE10'){
                let discount = this.cartSubtotal*0.1;
                if (discount > 50){
                    discount=50;
                }
                return discount;
            }
            return 0;
        },
        
        deliveryFee(){
            if(this.appliedCoupon === 'FREESHIP'){
                return 0;
            }
            return 4.99;
        },
        tax(){
            return this.cartSubtotal * 0.1;
        },
        total(){
            let total = this.cartSubtotal - this.discountAmount + this.deliveryFee + this.tax;
            if (total < 0){
                total=0;
            }
            return total;
        }
    },
    methods:{
        increment(index) {
            this.menuItems[index].amount++;
        },
        decrement(index) {
            if (this.menuItems[index].amount > 0) {
                this.menuItems[index].amount--;
            }
        },
        removeItem(index) {
            this.menuItems[index].amount = 0;
        },
        applyPromoCode() {
            if (this.couponCode === 'SAVE10') {
                this.appliedCoupon = 'SAVE10';
                this.couponMessage = '10% discount applied!';
            } else if (this.couponCode === 'FREESHIP') {
                this.appliedCoupon = 'FREESHIP';
                this.couponMessage = 'Free shipping applied!';
            } else {
                this.appliedCoupon = null;
                this.couponMessage = 'Invalid promo code.';
            }        },
        getItemPrice(item) {
            let addonPrice = item.selectedOptions.reduce((sum, optName) => {
                let opt = item.options.find(o => o.name === optName);
                return sum + (opt ? opt.price : 0);
            }, 0);
            return (item.basePrice + addonPrice) * item.amount;        }
    }
    
    
});