<?php include 'loadKeys.php'; ?>

<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>ENT Care Booking</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="book.css">
    </head>

    <body class="d-flex flex-column min-vh-100">
        <header>
            <a href="enthub.php"><button id="backEnthubButton">Back</button></a>
            <div class="headerTitle" style="font-weight: bold;">ENT Care Booking</div>
        </header>

        <div class="row" style="display: flex; justify-content: center; align-items: start; margin: 0px;">
            <section class="row" id="selectSpecilistQuestion">
                <h2>Which specialist do you need?</h2>
                <div class="row" id="firstQuestionBoxes">
                </div>
            </section>
            <section class="row" id="selectClinicQuestion" style="display: none;">
                <h2>Select the clinic that best fits you</h2>
                <div id="selectClinicMap" style="height: 500px; padding-bottom: 10px;">
                </div>
            </section>
            <section class="row" id="selectDateQuestion" style="display: none;">
                <h2>Select the available day that best suits you</h2>
                <div id="selectDayCalender" style="display: flex; justify-content: center;">
                    <div class="calendar">
                        <div class="calendar-header">
                            <button id="prevMonth">&#10094;</button>
                            <span id="monthYear"></span>
                            <button id="nextMonth">&#10095;</button>
                        </div>
                        <div class="calendar-days">
                            <span>Sun</span>
                            <span>Mon</span>
                            <span>Tue</span>
                            <span>Wed</span>
                            <span>Thu</span>
                            <span>Fri</span>
                            <span>Sat</span>
                        </div>
                        <div id="days" class="calendar-month"></div>
                    </div>
                </div>
            </section>
            <section class="row" id="selectDoctorQuestion" style="display: none;">
                <h2>Select which Doctor you want</h2>
                <div id="scrollDoctors"></div>
            </section>
            <section class="row" id="paitentInfoSection" style="display: none;">
                <h2>Enter your personal details here</h2>
                <form action="#" method="post" novalidate>
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label for="first_name" class="form-label">First Name:</label>
                            <input type="text" class="form-control" id="first_name" name="first_name" placeholder="Enter your first name" required>
                        </div>
                        <div class="col-md-6">
                            <label for="last_name" class="form-label">Last Name:</label>
                            <input type="text" class="form-control" id="last_name" name="last_name" placeholder="Enter your last name" required>
                        </div>
                    </div>

                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label for="age" class="form-label">Age:</label>
                            <input type="number" class="form-control" id="age" name="age" placeholder="Enter your age" min="1" max="120" required>
                        </div>
                        <div class="col-md-6">
                            <label for="gender" class="form-label">Gender:</label>
                            <select class="form-select" id="gender" name="gender" required>
                                <option value="">Select your gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label for="email" class="form-label">Email Address:</label>
                            <input type="email" class="form-control" id="email" name="email" placeholder="Enter your email address" required>
                        </div>
                        <div class="col-md-6">
                            <label for="phone_number" class="form-label">Phone Number:</label>
                            <input type="tel" class="form-control" id="phone_number" name="phone_number" placeholder="Enter your phone number" pattern="[0-9]{10}" required>
                        </div>
                    </div>

                    <div class="mb-3">
                        <label for="additional_information" class="form-label">Additional Information:</label>
                        <textarea class="form-control" id="additional_information" name="additional_information" rows="4" placeholder="Any additional information for the doctor"></textarea>
                    </div>
                </form>
                <p id="formErrorMessage"></p>
                <button id="toFinishSectionButton">Next</button>
            </section>
            <section class="row" id="bookButtonSection" style="display: none;">
                <h2>Press here to get an overview of your booking</h2>
                <button id="finishBookingButton">Next</button>
            </section>
        </div>

        <footer class="d-flex align-items-center justify-content-center mt-auto">
            <section class="" id="recapSection">
                <p class="repaceText d-inline" id="recap-specialist"><em>Specialist</em></p>
                <p class="repaceText d-inline" id="recap-clinic"><em>Clinic</em></p>
                <p class="repaceText d-inline" id="recap-date"><em>Date</em></p>
                <p class="repaceText d-inline" id="recap-doctor"><em>Doctor</em></p>
                
            </section>
        </footer>
    </body>
    
    <script src="bookingForm.js"></script>
    <!-- 3rd party scripts -->
    <script>var googleMapsAPIKey = "<?php echo urlencode($googleMapsAPIKey); ?>";</script>
    <script loading=async src="https://maps.googleapis.com/maps/api/js?key=<?php echo urlencode($googleMapsAPIKey);?>&v=beta&libraries=marker&callback=showGoogleMap"></script>
</html>