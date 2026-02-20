function generateReceipt(){
    let productName= document.getElementById("product-name").value;
    let productPrice= Number(document.getElementById("product-price").value);
    let productQty= Number(document.getElementById("product-qty").value);


    let subtotal = productPrice * productQty;
    let tax = subtotal * 0.12;
    let total = subtotal + tax;


    let receiptContent = `<h3>Receipt</h3>
                            <p><strong>ITEM: </strong>${productName}</p>
                            <p><strong>PRICE:</strong> ${productPrice.toFixed(2)}</p>
                            <p><strong>Quantity: </strong>${productQty}</p>
                            <hr>
                            <p><strong>SUBTOTAL: </strong>${subtotal}</p>
                            <p><strong>VAT (12%): </strong>${tax}</p>

                             <p><strong>Total Due:</strong> ${total.toFixed(2)}</p>`;

    //const receiptBox = document.getElementById("receipt-area");

    if (productPrice == "" || productQty == "" ){
        document.getElementById("receipt-area").innerHTML=`INVALID`;
        document.getElementById("receipt-area").style.display="block";
        //receiptBox.innerHTML = `INVALID NO INPUT`;
        //receiptBox.style.display="block";
    }
    else if(productPrice <= 0|| productQty <= 0 ){
        document.getElementById("receipt-area").innerHTML=`cant be less than zero`;
        document.getElementById("receipt-area").style.display="block";
        //receiptBox.innerHTML = `VALID IS 1 AND ABOVE`;
        //receiptBox.style.display="block";

    }
    else{
        document.getElementById("receipt-area").innerHTML=receiptContent;
        document.getElementById("receipt-area").style.display="block";
        // receiptBox.innerHTML = receiptContent;
       // receiptBox.style.display="block";
    }

}