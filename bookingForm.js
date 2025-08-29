var specialistQuestionSelected = null;
var specialistQuestionSelectedName = null;
var specialistQuestionSelectedIndex = null;

var firstTimeLoadMap;

function showFirstQuestionSpecialist(){
    fetch("database.php?callFunction=getSpecialities").then(response => response.json()).then(clinicsData => {
        //clinicsData.push({id: 0, speciality: "Not Sure", description: "Find out what you need"})
        //console.log(clinicsData);

        const container = document.getElementById("firstQuestionBoxes");
        container.innerHTML = "";

        function makeBoxSelected(index, name) {
            //console.log(index);
            const currentBox = document.getElementById("firstQuestionBox-"+index);
            specialistQuestionSelectedIndex = index + 1;

            document.getElementById("recap-specialist").innerHTML = clinicsData[index].speciality

            if (specialistQuestionSelected) {
                specialistQuestionSelected.classList.remove("specialistButtonBoxSelected");
            }
            specialistQuestionSelectedName = name;

            currentBox.classList.add("specialistButtonBoxSelected");
            specialistQuestionSelected = currentBox;

            const nextSection = document.getElementById("selectClinicQuestion");
            if (nextSection.style.display == "none") {
                firstTimeLoadMap = true
                nextSection.style.display = "block"
            }
            map.setZoom(9);
            map.setCenter(centerOfMap);
            closeAllMarkerInfoWindows(-1);
            avalibleClinicsUpdateMarkers();
            document.getElementById("selectClinicQuestion").scrollIntoView({behavior: "smooth", block: "center", inline: "center"});
        }

        clinicsData.forEach((item, x) => {
            const htmlBox = `
                <div class="col-md-4">
                    <button class="specialistButtonBox" id="firstQuestionBox-${x}">
                        <div class="option">
                            <h5 class="option-title">${item.speciality}</h5>
                            <p class="option-discribtion">${item.description}</p>
                        </div>
                    </button>
                </div>
            `;
            container.insertAdjacentHTML("beforeend", htmlBox); // have to use this so listeners attachments are kept to the buttons
            const currentBox = document.getElementById("firstQuestionBox-"+x);
            currentBox.addEventListener("click", () => makeBoxSelected(x, item.speciality));
        });
    });
}

var clinicQuestionSelected = null;
var clinicQuestionSelectedIndex = null;

var clinicMarkers = [];
var markerInfoWindows = [];
var markerListeners = [];
var markerCenters = [];
var map;
var centerOfMap = {lat: 0, lng: 0}

const avaliableColour = "#EA4335"
const notAvaliableColour = "#7F7F7F"

async function showGoogleMap() {
    fetch("database.php?callFunction=getClinics").then(response => response.json()).then(clinicsData => {
        let clinicDataLength = clinicsData.length;
        clinicMarkers = new Array(clinicDataLength).fill(null);
        markerListeners = new Array(clinicDataLength).fill(null);
        markerInfoWindows = new Array(clinicDataLength).fill(null);
        markerCenters = new Array(clinicDataLength).fill(null);
        
        let sum_lat = 0;
        let sum_lng = 0;
        for (let i = 0; i < clinicsData.length; i++) {
            sum_lat += parseFloat(clinicsData[i].latitude);
            sum_lng += parseFloat(clinicsData[i].longitude);
        }
        const centreLat = sum_lat / clinicsData.length;
        const centreLng = sum_lng / clinicsData.length;

        centerOfMap.lat = centreLat;
        centerOfMap.lng = centreLng;
        
        map = new google.maps.Map(document.getElementById("selectClinicMap"), {
            center: {lat: centreLat, lng: centreLng},
            zoom: 9,
            mapId: "<?php echo $googleMapsID;?>",
        });
        
        clinicsData.forEach((row, x) => {
            //console.log(row.latitude+" "+row.longitude)
            const avaliblePin = new google.maps.marker.PinElement({
                background: avaliableColour,
                borderColor: avaliableColour
            });

            let marker = new google.maps.marker.AdvancedMarkerElement({
                position: {lat: parseFloat(row.latitude), lng: parseFloat(row.longitude)},
                map: map,
                title: row.name,
                content: avaliblePin.element
            });
            
            const url = "https://maps.googleapis.com/maps/api/geocode/json?latlng="+row.latitude+","+row.longitude+"&key="+googleMapsAPIKey;
            let clinicAddress = null;
            fetch(url).then(response => response.json()).then(data => {
                //console.log(data);
                //console.log(googleMapsAPIKey);
                if ((data.status === "OK") && (data.results.length > 0)) {
                    clinicAddress = data.results[0].formatted_address;
                    //console.log("1: " + clinicAddress);

                    const infoWindowContent = `<div><h3>${row.name}</h3><p>${clinicAddress}</p><button id="googleMarkerButton" onclick=clinicSelected(${encodeURIComponent(x)},"${encodeURIComponent(row.name)}");>Select Clinic</button></div>`;
                    const infoWindow = new google.maps.InfoWindow({content: infoWindowContent});
                    markerCenters[x] = {lat: parseFloat(row.latitude), lng: parseFloat(row.longitude)};
                    markerInfoWindows[x] = infoWindow;
                }
            })
            .catch(error => {
                console.error("Error:", error);
                const infoWindowContent = `<div><h3>${row.name}</h3><p><em>Failed to load address...</em></p><button id="googleMarkerButton" onclick=clinicSelected(${encodeURIComponent(x)},"${encodeURIComponent(row.name)}");>Select Clinic</button></div>`;
                const infoWindow = new google.maps.InfoWindow({content: infoWindowContent});
                markerCenters[x] = {lat: centreLat, lng: centreLng};
                markerInfoWindows[x] = infoWindow;
                
            });
            clinicMarkers[x] = marker;
        });
    });
    //console.log("Loaded Google Maps");
    //d-flex flex-column min-vh-100
    //d-flex align-items-center justify-content-center mt-auto
}

async function clinicSelected(x, name) {
    const nextSection = document.getElementById("selectDateQuestion");
    if (nextSection.style.display == "none") {
        nextSection.style.display = "block";
    }
    clinicQuestionSelected = decodeURIComponent(name);
    clinicQuestionSelectedIndex = parseInt(decodeURIComponent(x))+1
    document.getElementById("recap-clinic").innerHTML = decodeURIComponent(name)
    await renderCalendar(currentDate);
    document.getElementById("selectDateQuestion").scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
}

function closeAllMarkerInfoWindows(index) {
    //console.log(markerInfoWindows);
    markerInfoWindows.forEach((infoWindow, x) => {
        if (index != x){
            infoWindow.close();
        } 
        /*
        else {
            console.log("keep "+x)
        }
        */
    });
  }

function avalibleClinicsUpdateMarkers(){
    //console.log(clinicMarkers);
    fetch("database.php?callFunction=specificClinic"+String(specialistQuestionSelectedIndex)).then(response => response.json()).then(avalibleClinics => {
        //console.log("database.php?callFunction=specificClinic"+String(specialistQuestionSelectedIndex));
        //console.log(avalibleClinics);
        clinicMarkers.forEach((marker, x) => {
            //console.log(marker);
            let avalible = false;
            for (let y = 0; y < avalibleClinics.length; y++) {
                if (x == avalibleClinics[y].clinic_id-1) {
                    avalible = true;
                    break;
                }
            }
            //console.log(String(x)+String(avalible));
            //console.log(markerListeners[x])
            //console.log(String(x) + String(avalible) + String(markerListeners[x]));
            if (avalible) {
                if ((markerListeners[x] == null) || (markerListeners[x] == undefined) || (firstTimeLoadMap)){
                
                    //marker.opacity = 1;
                    const avaliblePin = new google.maps.marker.PinElement({
                        background: avaliableColour,
                        borderColor: avaliableColour
                    });
                    marker.content = avaliblePin.element;
                    
                    let aMarkerListener = marker.addListener("gmp-click", function () {
                        markerInfoWindows[x].open(map, marker);
                        map.setZoom(12);
                        map.setCenter(markerCenters[x]);
                        closeAllMarkerInfoWindows(x);
                        //console.log(x);
                    });
                    //console.log(markerListeners);
                    markerListeners.splice(x, 1, aMarkerListener);
                    //console.log(markerListeners);
                }
                if ((clinicQuestionSelectedIndex == x)) {
                    renderCalendar(currentDate);
                    if (dateQuestionSelected == null){
                        const doctorSection = document.getElementById("selectDoctorQuestion");
                        if (doctorSection.style.display == "block") {
                            doctorSection.style.display = "none";
                        }
                        const bookButtonSection = document.getElementById("bookButtonSection");
                        if (bookButtonSection.style.display == "block") {
                            bookButtonSection.style.display = "none";
                        }
                    }
                }
            } else {
                if ((markerListeners[x] != null) || (markerListeners[x] != undefined) || (firstTimeLoadMap)){
                    //marker.opacity = 0.8;
                    const notAvaliblePin = new google.maps.marker.PinElement({
                        background: notAvaliableColour,
                        borderColor: notAvaliableColour,
                        glyphColor: "#000"
                    });
                    marker.content = notAvaliblePin.element;
                    
                    google.maps.event.removeListener(markerListeners[x]);
                    markerListeners[x] = null;
                }

                // if the user changes their specilist and the previous clinic doesn;t
                if (clinicQuestionSelectedIndex == x) {
                    clinicQuestionSelected = null;
                    clinicQuestionSelectedIndex = null;
                    document.getElementById("recap-clinic").innerHTML = "<em>Clinic</em>";
                    document.getElementById("recap-date").innerHTML = "<em>Date</em>";
                    document.getElementById("recap-doctor").innerHTML = "<em>Doctor</em>";

                    const specilistSection = document.getElementById("selectSpecilistQuestion");
                    specilistSection.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
                    const dateSection = document.getElementById("selectDateQuestion");
                    if (dateSection.style.display == "block") {
                        dateSection.style.display = "none";
                    }
                    const doctorSection = document.getElementById("selectDoctorQuestion");
                    if (doctorSection.style.display == "block") {
                        doctorSection.style.display = "none";
                    }
                    const bookButtonSection = document.getElementById("bookButtonSection");
                    if (bookButtonSection.style.display == "block") {
                        bookButtonSection.style.display = "none";
                    }
                }
            }
            //console.log(String(x) + String(avalible) + String(markerListeners[x]));
        });

        if (firstTimeLoadMap){
            firstTimeLoadMap = false;
        }
    });
}

var dateQuestionSelected = null;
var dateQuestionSelectedDayIndex = null;

const prevButton = document.getElementById("prevMonth");
const nextButton = document.getElementById("nextMonth");
const monthYear = document.getElementById("monthYear");
const daysContainer = document.getElementById("days");

let currentDate = new Date();

async function renderCalendar(date) {
    //console.log("SELECT DISTINCT `weekday` FROM `consultant_schedule` INNER JOIN `consultants` ON `consultant_schedule`.`consultant_id`=`consultants`.`id` WHERE speciality_id = " +String(specialistQuestionSelectedIndex)+ " AND clinic_id = " + String(clinicQuestionSelectedIndex)+" ORDER BY `weekday`");
    //console.log(specialistQuestionSelectedIndex);
    //console.log(clinicQuestionSelectedIndex);
    var avalibleWeekdays = [];
    await fetch("database.php?callFunction=calenderAvalible-"+String(specialistQuestionSelectedIndex)+"-"+String(clinicQuestionSelectedIndex)).then(response => response.json()).then(avalibleWeekdaysData => {
        avalibleWeekdays = avalibleWeekdaysData;
        //console.log(avalibleWeekdays);
    });

    //console.log(avalibleWeekdays);

    const currentMonth = date.getMonth();
    const currentYear = date.getFullYear();

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthYear.innerText = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDateOfMonth = new Date(currentYear, currentMonth + 1, 0);

    const totalDaysInMonth = lastDateOfMonth.getDate();

    const startingDay = firstDayOfMonth.getDay();

    daysContainer.innerHTML = "";

    for (let i = 0; i < startingDay; i++) {
        const blankDay = document.createElement("div");
        daysContainer.appendChild(blankDay);
    }

    const nextSection = document.getElementById("selectDoctorQuestion");
    for (let i = 1; i <= totalDaysInMonth; i++) {
        let dayElement = document.createElement("div");
        dayElement.innerText = i;
        
        let weekDayIndex = (((i-1)+startingDay)+6)%7;

        if (avalibleWeekdays.length != 0){
            avalibleDay = false;
            for (let x = 0; x < avalibleWeekdays.length;x++){
                //console.log(avalibleWeekdays[x].weekday);
                if (avalibleWeekdays[x].weekday == weekDayIndex){
                    avalibleDay = true;
                    break;
                }
            }
        } else {
            avalibleDay = true;
        }

        if (avalibleDay){
            dayElement.addEventListener("click", () => {
                const selected = document.querySelector(".dateSelected");
                if (selected) {
                    selected.classList.remove("dateSelected");
                }
                dayElement.classList.add("dateSelected");
                dateQuestionSelected = i + "/" + currentMonth + "/" + currentYear;
                document.getElementById("recap-date").innerHTML = dateQuestionSelected;
                dateQuestionSelectedDayIndex = weekDayIndex;
                //console.log(dateQuestionSelectedDayIndex);
                if (nextSection.style.display == "none") {
                    nextSection.style.display = "block";
                    nextSection.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
                }
                doctorQuestionSelected = null;
                doctorQuestionDoctorName = null;
                document.getElementById("recap-doctor").innerHTML = "<em>Doctor</em>"

                displayAvalibleDoctors(true);
            });
            //console.log(i+"/"+currentMonth+"/"+currentYear +"   "+ dateQuestionSelected);
            if (i+"/"+currentMonth+"/"+currentYear == dateQuestionSelected) {
                dayElement.classList.add("dateSelected");
                displayAvalibleDoctors(false);
            }
        } else {
            if (dateQuestionSelected == i + "/" + currentMonth + "/" + currentYear){
                dateQuestionSelected = null;
                dateQuestionSelectedDayIndex = null;
            }
            dayElement.classList.add("dateUnavalible");
        }
        daysContainer.appendChild(dayElement);
    }
}

prevButton.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
});

nextButton.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
});

var doctorQuestionSelected = null;
var doctorQuestionDoctorName = null;
var doctorQuestionDoctorFee = null;

function displayAvalibleDoctors(scrollToAfterLoading) {
    //console.log("database.php?callFunction=doctorSearch-" + String(specialistQuestionSelectedIndex) + "-" + String(clinicQuestionSelectedIndex) + "-" + String(dateQuestionSelectedDayIndex));
    let scrollDoctorsHTML = document.getElementById("scrollDoctors");
    
    let tempInnerHTMLvalues = "";
    fetch("database.php?callFunction=doctorSearch-" + String(specialistQuestionSelectedIndex) + "-" + String(clinicQuestionSelectedIndex) + "-" + String(dateQuestionSelectedDayIndex)).then(response => response.json()).then(doctorsData => {
        //console.log(doctorsData);
        doctorsData.forEach((doctor, x) => {
            let htmlBox = `
                <div class="doctorBox" id="doctorButton-${x}" onclick=selectDoctor("${encodeURIComponent(doctor.name)}",${x},"${encodeURIComponent(doctor.consultation_fee)}");>
                    <h3>${doctor.name}</h3>
                    <img id="doctorImageIcon" src="person_icon.png"></img>
                    <p>Fee: £${doctor.consultation_fee}</p>
                    <p>Clinic: ${clinicQuestionSelected}</p>
                    <p>Specialist: ${specialistQuestionSelectedName}</p>
                </div>`;
            tempInnerHTMLvalues += htmlBox;
        });
        scrollDoctorsHTML.innerHTML = tempInnerHTMLvalues;

        let whenMouseIsDown = false;
        let startX;
        let scrollLeft;

        const scrollDoctorSection = document.getElementById("scrollDoctors");

        // When mouse is pressed down
        scrollDoctorSection.addEventListener("mousedown", (e) => {
            whenMouseIsDown = true;
            scrollDoctorSection.style.cursor = "grabbing"; // Change cursor to grabbing
            startX = e.pageX - scrollDoctorSection.offsetLeft;
            scrollLeft = scrollDoctorSection.scrollLeft;
        });

        // When mouse is released
        scrollDoctorSection.addEventListener("mouseup", () => {
            whenMouseIsDown = false;
            scrollDoctorSection.style.cursor = "grab"; // Change cursor back to grab
        });

        // When mouse is moving (dragging)
        scrollDoctorSection.addEventListener("mousemove", (e) => {
            if (!whenMouseIsDown) return; // If the mouse button is not pressed, exit the function

            const x = e.pageX - scrollDoctorSection.offsetLeft;
            const walk = (x - startX) * 2; // Multiplier to adjust scroll speed
            scrollDoctorSection.scrollLeft = scrollLeft - walk;
        });

        // Optional: Prevent text selection while dragging
        scrollDoctorSection.addEventListener("selectstart", (e) => {
            e.preventDefault();
        });


        if (scrollToAfterLoading){
            document.getElementById("selectDoctorQuestion").scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
        }
    }).catch(error => {
        console.log(error);
    });
    //console.log("finished showing doctors");
}

function selectDoctor(doctorName, index, fee) {
    doctorQuestionDoctorName = decodeURIComponent(doctorName);
    doctorQuestionDoctorFee = decodeURIComponent(fee);
    const nextSection = document.getElementById("paitentInfoSection");
    if (nextSection.style.display == "none") {
        nextSection.style.display = "block";
        nextSection.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
    }
    document.getElementById("recap-doctor").innerHTML = decodeURIComponent(doctorQuestionDoctorName)

    const currentDoctorBox = document.getElementById("doctorButton-"+index);
    if (doctorQuestionSelected) {
        doctorQuestionSelected.classList.remove("doctorBoxSelected");
    }
    currentDoctorBox.classList.add("doctorBoxSelected");
    doctorQuestionSelected = currentDoctorBox;
}

function validateForm() {
    let isTheFormValid = true;
    const errorMsgText = document.getElementById("formErrorMessage");

    const phoneNumberElement = document.getElementById("phone_number");
    const phoneNumber = phoneNumberElement.value.trim();
    if (/^(\+)?\d+$/.test(phoneNumber)){
        phoneNumberElement.classList.remove("formError");
    } else {
        phoneNumberElement.classList.add("formError");
        isTheFormValid = false;
        errorMsgText.innerHTML = "Your phone number should only have numbers";
    }

    const emailNameElement = document.getElementById("email");
    const emailName = emailNameElement.value.trim();
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailName)){
        emailNameElement.classList.remove("formError");
    } else {
        emailNameElement.classList.add("formError");
        isTheFormValid = false;
        errorMsgText.innerHTML = "Please enter a valid email address";
    }

    const genderNameElement = document.getElementById("gender");
    const genderName = genderNameElement.value.trim();
    if (genderName != ""){
        genderNameElement.classList.remove("formError");
    } else {
        genderNameElement.classList.add("formError");
        isTheFormValid = false;
        errorMsgText.innerHTML = "Please select an option for your gender";
    }

    const ageNameElement = document.getElementById("age");
    const ageName = ageNameElement.value.trim();
    if (/^\d+$/.test(ageName)){
        ageNameElement.classList.remove("formError");
    } else {
        ageNameElement.classList.add("formError");
        isTheFormValid = false;
        errorMsgText.innerHTML = "Your last age should only have numbers";
    }

    const lastNameElement = document.getElementById("last_name");
    const lastName = lastNameElement.value.trim();
    if (/^[A-Za-z]+$/.test(lastName)){
        lastNameElement.classList.remove("formError");
    } else {
        lastNameElement.classList.add("formError");
        isTheFormValid = false;
        errorMsgText.innerHTML = "Your last name should only have letters";
    }

    const firstNameElement = document.getElementById("first_name");
    const firstName = firstNameElement.value.trim();
    if (/^[A-Za-z]+$/.test(firstName)){
        firstNameElement.classList.remove("formError");
    } else {
        firstNameElement.classList.add("formError");
        isTheFormValid = false;
        errorMsgText.innerHTML = "Your first name should only have letters";
    }

    if (isTheFormValid) {
        errorMsgText.style.display = "none";
    } else {
        errorMsgText.style.display = "block";
    }
    return isTheFormValid;
}

document.getElementById("toFinishSectionButton").addEventListener("click", () => {
    if (validateForm()){
        const nextSection = document.getElementById("bookButtonSection");
        if (nextSection.style.display == "none") {
            nextSection.style.display = "block";
            nextSection.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
        }
        document.getElementById("toFinishSectionButton").style.display = "none";
    }
});

document.getElementById("finishBookingButton").addEventListener("click", () => {
    if ((specialistQuestionSelectedName != null)&&
        (clinicQuestionSelected != null)&&
        (dateQuestionSelected != null)&&
        (doctorQuestionDoctorName != null)&&
        (doctorQuestionDoctorFee != null)) {

        const storedData = sessionStorage.getItem("ticketData");
        if (storedData) {
            sessionStorage.removeItem("ticketData");
        }

        const ticketData = {
            specialist: specialistQuestionSelectedName,
            clinic: clinicQuestionSelected,
            date: dateQuestionSelected,
            doctor: doctorQuestionDoctorName,
            fee: doctorQuestionDoctorFee,
            first_name: document.getElementById("first_name").value,
            last_name: document.getElementById("last_name").value,
            age: document.getElementById("age").value,
            gender: document.getElementById("gender").value,
            email: document.getElementById("email").value,
            phone_number: document.getElementById("phone_number").value,
            additional_information: document.getElementById("additional_information").value
        };

        sessionStorage.setItem("ticketData", JSON.stringify(ticketData));
        window.location.href = "ticket.php";
    }
});

showFirstQuestionSpecialist();