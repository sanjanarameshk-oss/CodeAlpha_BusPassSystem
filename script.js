function generatePass(){

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let mobile = document.getElementById("mobile").value;
    let route = document.getElementById("route");

    let routeName = route.options[route.selectedIndex].text;
    let fare = route.value;

    document.getElementById("result").innerHTML =
    `
    <h2>Bus Pass Generated Successfully</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Age:</b> ${age}</p>
    <p><b>Mobile:</b> ${mobile}</p>
    <p><b>Route:</b> ${routeName}</p>
    <p><b>Fare:</b> ₹${fare}</p>
    `;
}