<?php include 'loadKeys.php'; ?>

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ENT Care Hub</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="enthub.css">
  </head>

  <body>
    <header>
      <!-- top menu bar for navigation -->
      <nav class="navbar navbar-expand-lg navbar-light">
        <div class="container-fluid">
          <h3 class="navbar-brand">ENT Care</h3>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse justify-content-center" id="navbarNav">
            <ul class="navbar-nav">
              <li class="nav-item mx-4">
                <p id="scrollToHero" class="nav-link active" style="cursor: pointer; margin: 0px" aria-current="page">Home</p>
              </li>
              <li class="nav-item mx-4">
                <p id="scrollToSpeicalistInfo" class="nav-link" style="cursor: pointer; margin: 0px">Specialist</p>
              </li>
              <li class="nav-item mx-4">
                <p id="scrollToLocationInfo" class="nav-link" style="cursor: pointer; margin: 0px">Location</p>
              </li>
              <li class="nav-item mx-4">
                <p id="scrollToReviews" class="nav-link" style="cursor: pointer; margin: 0px">Reviews</p>
              </li>
              <li class="nav-item mx-4">
                <p id="scrollToBooking" class="nav-link" style="cursor: pointer; margin: 0px">Booking</p>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>

    <!-- First sight, hero page, text on left, image on right -->
    <section id="heroSection" class="d-flex justify-content-center align-items-center">
      <div class="row" style="width: 90%; height: 100%; display: flex; justify-content: center; align-items: center;">
        <div class="col-12 col-md-6 d-flex justify-content-center align-items-center">
          <div>
            <h1>ENT Care Hub</h1>
            <h2>Find a clinic near you</h2>
            <p>Specialist doctors for Ears, Nose and Throat</p>
            <p style="margin: 0px 0px 5px 0px">Press the button below to make a booking now</p>
            <a href="book.php"><button id="bookButton">Book Here</button></a>
          </div>
        </div>
        <div class="col-12 col-md-6 d-flex justify-content-center align-items-center">
          <div class="d-flex justify-content-center align-items-center">
            <img src="ENT_Icon.png" class="img-fluid" style="width: 60%; height: 60%;" alt="Ear, Nose and Throat Icon">
          </div>
        </div>
      </div>
    </section>

    <section id="speicialitySection" class="d-flex justify-content-center align-items-center">
      <div class="row centered-div" style="width: 90%; height: 100%; display: flex; justify-content: center; align-items: center;">
        <h2>Our Specialists</h2>
        <div class="row justify-content-center align-items-center" id="speicialistInfoBoxes" style="width: 100%; height: 100%; display: flex;">
          <!-- script to make rows for each specialist typa from database -->
          <script>
            fetch('database.php?callFunction=getSpecialities').then(response => response.json()).then(data => {
              //console.log(data);
              document.getElementById("speicialistInfoBoxes").innerHTML = "";
              data.forEach(row => {
                const parentDiv = document.createElement("div");
                parentDiv.classList.add("col-12", "custom-div");
			          parentDiv.id = "specialistBox"

                const childDiv = document.createElement("div");
                childDiv.classList.add("d-flex", "justify-content-between", "align-items-center");

                const leftP = document.createElement("p");
                leftP.textContent = row.speciality;
                leftP.classList.add("text-center")
                leftP.id = "specialistText"
                const rightP = document.createElement("p");
                rightP.textContent = row.description;
                rightP.classList.add("text-center")
                rightP.id = "specialistText"

                childDiv.appendChild(leftP)
                childDiv.appendChild(rightP)
			          parentDiv.appendChild(childDiv);
                document.getElementById("speicialistInfoBoxes").appendChild(parentDiv);
              });
            });
          </script>
        </div>
      </div>
    </section>

    <!-- Interactive map, get clinic data, left text, right map -->
    <section id="locationSection" class="d-flex justify-content-center align-items-center">
      <div class="row" style="width: 90%; height: 100%; display: flex; justify-content: center; align-items: start;">
        <div class="col-12 col-md-6 d-flex justify-content-center align-items-center">
          <div>
            <h2>Click on the clinic to find out more</h2>
            <!--<p>Our clinics are located in Derby, Nottingham, Loughborough and Leicester</p>-->
            <p id="clinicInfo">Find the clinic that best suits you</p>
          </div>
        </div>  
        <div class="col-12 col-md-6 d-flex justify-content-center align-items-center">
          <div id="map" style="height: 500px; width: 100%;">
            <!-- script for map -->
            <script>
              async function showGoogleMap() {
                fetch('database.php?callFunction=getClinics').then(response => response.json()).then(clinicsData => {
                  let sum_lat = 0;
                  let sum_lng = 0;
                  for (let i = 0; i < clinicsData.length; i++) {
                    sum_lat += parseFloat(clinicsData[i].latitude);
                    sum_lng += parseFloat(clinicsData[i].longitude);
                  }
                  const centreLat = sum_lat / clinicsData.length;
                  const centreLng = sum_lng / clinicsData.length;
                  
                  map = new google.maps.Map(document.getElementById("map"), {
                    center: { lat: centreLat, lng: centreLng },
                    zoom: 9,
                    mapId: "<?php echo $googleMapsID;?>",
                  });
                  
                  
                  clinicsData.forEach(row => {
                    //console.log(row.latitude+" "+row.longitude)
                    let marker = new google.maps.marker.AdvancedMarkerElement({
                      position: {lat: parseFloat(row.latitude), lng: parseFloat(row.longitude)},
                      map: map,
                      title: row.name
                    });
                    
                    const url = "https://maps.googleapis.com/maps/api/geocode/json?latlng="+row.latitude+","+row.longitude+"&key=<?php echo urlencode($googleMapsAPIKey);?>";
                    let clinicAddress = null
                    fetch(url).then(response => response.json()).then(data => {
                        if (data.status === "OK") {
                            let fullAddress = null;
                            if (data.results.length > 0) {
                                fullAddress = data.results[0].formatted_address;
                                clinicAddress = fullAddress
                            }
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });

                    marker.addListener("gmp-click", function () {
                      if (clinicAddress == null) {
                        document.getElementById("clinicInfo").innerHTML = "<p>Clinic Name: "+row.name+"<br>Address: <em>Failed to load...</em><br>Car Parking: "+row.car_parking+"<br>Disabled Access: "+row.disabled_access+"</p>";
                      }else {
                        document.getElementById("clinicInfo").innerHTML = "<p>Clinic Name: "+row.name+"<br>Address: "+clinicAddress+"<br>Car Parking: "+row.car_parking+"<br>Disabled Access: "+row.disabled_access+"</p>";
                      }
                    });
                  });
                })             
              }
            </script>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive reviews, get feedback data, graph on left, reviews on right -->
    <section id="doctorReviewSection" class="row d-flex justify-content-center align-items-center">
      <div class="row" style="width: 90%; height: 100%; display: flex; justify-content: center; align-items: center;">
        <h1>Doctor Reviews</h1>  
        <div class="col-12 col-md-6 d-flex justify-content-center align-items-center">
          <div clas="row" style="width: 100%">
            <div class="col" id="doctorInputDiv">
                <div style="width: 100%">
                  <input type="text" id="doctorNameField" name="doctorName">
                  <div class="row" id="searchSuggestions"></div>
                </div>
                <span id="doctorSearchClearButton">x</span>
                <button id="doctorSearchButton">
                <img class="searchIcon" src="searchIcon.png" alt="Search">
                </button>
            </div>
            <p>Doctor: All Doctors</p>
            <div class="loadingspinner" id="loadingspinner">
              <div id="square1"></div>
              <div id="square2"></div>
              <div id="square3"></div>
              <div id="square4"></div>
              <div id="square5"></div>
            </div>
            <canvas id="doctorRatingBarChart" width="100%" height="40%" style="display: none"></canvas>
            <p id="doctorAverageRating">An average rating of ...</p>
            <p id="doctorReviewCount">Across ... reviews</p>
          </div>
        </div>
        <div class="col-12 col-md-6 d-flex justify-content-center align-items-center" id="doctorFeedbackDiv">
          <div class="row customScroll" id="doctorFeedback">

          </div>
              
        </div>
      </div>
    </section>

    <!-- final section, allow user to book via button -->
    <section id="bookingSection" class="d-flex justify-content-center align-items-center">
      <div class="row" style="width: 90%; height: 100%; display: flex; justify-content: center; align-items: start;">
        <h1>Make a Booking</h1>
        <p>Click the button below to make a booking</p>
        <a href="book.php"><button id="bookButton">Book Here</button></a>
      </div>
    </section>

    <!-- bunch of links <a> -->
    <footer>
    </footer>
  </body>
  
  <!-- 3rd party scripts -->
  <script loading=async src="https://maps.googleapis.com/maps/api/js?key=<?php echo urlencode($googleMapsAPIKey);?>&v=beta&libraries=marker&callback=showGoogleMap"></script>
  <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2"></script>
  <!-- My own scripts -->
  <script src="cleanUpAnimations.js"></script>
  <script src="doctorRatting.js"></script>
</html>
