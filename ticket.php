<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>ENT Care Ticket</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="ticket.css">
    </head>
    <body class="d-flex flex-column min-vh-100">
        <header>
            <a href="book.php"><button id="restartEnthubButton">Restart</button></a>
            <div class="headerTitle" style="font-weight: bold;">ENT Care Ticket</div>
        </header>
        
        <section class="row d-flex justify-content-center align-items-center" style="margin: 0px;">
            <div class="bookingContents row">
                <span class="bookingTicketTitle">Your Booking</span>
                <div class="groupOfInfo">
                    <h2>Personal Details</h2>
                    <div class="row">
                        <p class="col" id="first_name">First Name:</p>
                        <p class="col" id="last_name">Last Name:</p>
                    </div>
                    <div class="row">
                        <p class="col" id="age">Age:</p>
                        <p class="col" id="gender">Gender:</p>
                    </div>
                    <div class="row">
                        <p class="col" id="email">Email:</p>
                        <p class="col" id="phone_number">Phone Number:</p>
                    </div>
                </div>

                <div class="groupOfInfo">
                    <h2>Booking Information</h2>
                    <div class="row">
                        <p class="col" id="clinic">Clinic:</p>
                        <p class="col" id="date">Date:</p>
                    </div>
                    <div class="row">
                        <p class="col" id="specialist">Specialist:</p>
                        <p class="col" id="doctor_name">Doctor Name:</p>
                        <p class="col" id="doctor_fee">Doctor Fee:</p>
                    </div>
                </div>

                <div class="groupOfInfo">
                    <h2>Other</h2>
                    <p id="additional_information">Additional Information:</p>
                </div>
            </div>
            <button id="comfirmBookingButton">Confirm Booking</button>
        </section>
        <section class="row d-flex justify-content-center align-items-center" style="margin: 0px;">

        </section>
    </body>

    <script>
        // Retrieve data from sessionStorage
        const storedData = sessionStorage.getItem('ticketData');
        if (storedData) {
            const ticketData = JSON.parse(storedData);

            document.getElementById("first_name").innerHTML = `First Name: ${ticketData.first_name}`;
            document.getElementById("last_name").innerHTML = `Last Name: ${ticketData.last_name}`;
            document.getElementById("age").innerHTML = `Age: ${ticketData.age}`;
            document.getElementById("gender").innerHTML = `Gender: ${ticketData.gender}`;
            document.getElementById("email").innerHTML = `Email: ${ticketData.email}`;
            document.getElementById("phone_number").innerHTML = `Phone Number: ${ticketData.phone_number}`;

            document.getElementById("specialist").innerHTML = `Specialist: ${ticketData.specialist}`;
            document.getElementById("clinic").innerHTML = `Clinic: ${ticketData.clinic}`;
            document.getElementById("date").innerHTML = `Date: ${ticketData.date}`;
            document.getElementById("doctor_name").innerHTML = `Doctor: ${ticketData.doctor}`;
            document.getElementById("doctor_fee").innerHTML = `Consultant Fee: ${ticketData.fee}`;
            
            if (ticketData.additional_information == "") {
                document.getElementById("additional_information").innerHTML = `Additional Information: None`;
            } else {
                document.getElementById("additional_information").innerHTML = `Additional Information: ${ticketData.additional_information}`;
            }
        } else {
            //document.getElementById('ticket-details').textContent = "No booking details found.";
        }
    </script>
</html>