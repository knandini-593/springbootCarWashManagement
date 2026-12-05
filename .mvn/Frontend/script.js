const API_URL = "http://localhost:6080/api/car-wash-services";

// GET ALL SERVICES
function getAllServices() {

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to fetch services");
            }
            return response.json();
        })
        .then(data => {
            displayServices(data);
        })
        .catch(error => alert(error.message));
}


// DISPLAY SERVICES
function displayServices(services) {

    const table = document.getElementById("serviceTable");

    table.innerHTML = "";

    if (!Array.isArray(services)) {
        services = [services];
    }

    if (services.length === 0) {
        table.innerHTML =
            "<tr><td colspan='9'>No services found</td></tr>";
        return;
    }

    services.forEach(service => {

        let status = service.availabilityStatus
            ? "Available" : "Not Available";

        let statusClass = service.availabilityStatus
            ? "available" : "unavailable";

        table.innerHTML += `
            <tr>
                <td>${service.serviceId}</td>
                <td>${service.serviceName}</td>
                <td>${service.serviceType}</td>
                <td>${service.vehicleType}</td>
                <td>₹${service.servicePrice}</td>
                <td>${service.estimatedDuration} min</td>
                <td>${service.serviceDescription}</td>
                <td class="${statusClass}">${status}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editService(${service.serviceId})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteService(${service.serviceId})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}


// ADD AND UPDATE SERVICE
document.getElementById("serviceForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let id = document.getElementById("serviceId").value;

    const service = {

        serviceName: document.getElementById("serviceName").value,

        serviceType: document.getElementById("serviceType").value,

        vehicleType: document.getElementById("vehicleType").value,

        servicePrice: Number(
            document.getElementById("servicePrice").value
        ),

        estimatedDuration: Number(
            document.getElementById("estimatedDuration").value
        ),

        serviceDescription:
            document.getElementById("serviceDescription").value,

        availabilityStatus:
            document.getElementById("availabilityStatus").value === "true"
    };

    let url = API_URL;
    let method = "POST";

    // UPDATE
    if (id !== "") {
        url = API_URL + "/" + id;
        method = "PUT";
    }

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(service)
    })

    .then(response => {
        if (!response.ok) {
            throw new Error("Operation failed");
        }
        return response.text();
    })

    .then(() => {

        if (id === "") {
            alert("Service Added Successfully!");
        } else {
            alert("Service Updated Successfully!");
        }

        resetForm();
        getAllServices();

    })

    .catch(error => alert(error.message));

});


// GET SERVICE BY ID
function searchService() {

    let id = document.getElementById("searchId").value;

    if (id === "") {
        alert("Please Enter Service ID");
        return;
    }

    fetch(API_URL + "/" + id)

        .then(response => {
            if (!response.ok) {
                throw new Error("Service Not Found");
            }
            return response.json();
        })

        .then(data => {
            displayServices(data);
        })

        .catch(error => alert(error.message));
}


// EDIT SERVICE
function editService(id) {

    fetch(API_URL + "/" + id)

        .then(response => {
            if (!response.ok) {
                throw new Error("Service Not Found");
            }
            return response.json();
        })

        .then(service => {

            document.getElementById("serviceId").value =
                service.serviceId;

            document.getElementById("serviceName").value =
                service.serviceName;

            document.getElementById("serviceType").value =
                service.serviceType;

            document.getElementById("vehicleType").value =
                service.vehicleType;

            document.getElementById("servicePrice").value =
                service.servicePrice;

            document.getElementById("estimatedDuration").value =
                service.estimatedDuration;

            document.getElementById("serviceDescription").value =
                service.serviceDescription;

            document.getElementById("availabilityStatus").value =
                String(service.availabilityStatus);

            document.getElementById("formTitle").innerText =
                "Update Service";

            document.getElementById("submitBtn").innerText =
                "Update Service";

            window.scrollTo(0, 0);

        })

        .catch(error => alert(error.message));
}


// DELETE SERVICE
function deleteService(id) {

    if (confirm("Are you sure you want to delete this service?")) {

        fetch(API_URL + "/" + id, {
            method: "DELETE"
        })

        .then(response => {
            if (!response.ok) {
                throw new Error("Delete Failed");
            }

            alert("Service Deleted Successfully!");

            getAllServices();
        })

        .catch(error => alert(error.message));
    }
}


// CLEAR FORM
function resetForm() {

    document.getElementById("serviceForm").reset();

    document.getElementById("serviceId").value = "";

    document.getElementById("formTitle").innerText =
        "Add New Service";

    document.getElementById("submitBtn").innerText =
        "Add Service";
}


// LOAD SERVICES WHEN PAGE OPENS
getAllServices();