var ctx = document.getElementById("doctorRatingBarChart").getContext("2d");
var ratingBarChart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["1", "2", "3", "4", "5"],
        datasets: [{
            label: "Ratings",
            data: [0, 0, 0, 0, 0],
            backgroundColor: "#FF7E47",
            barThickness: 20
        }]
    },
    plugins: [ChartDataLabels],
    options: {
        layout: {
            padding: {
                top: 20
            }
        },
        plugins: {
            datalabels: {
                display: function(context) {
                    const value = context.dataset.data[context.dataIndex];
                    const index = context.dataIndex;
                    return value >= 0 || index === 0;
                },
                display: function(context) {
                    const value = context.dataset.data[context.dataIndex];
                    const index = context.dataIndex;
                    return value >= 0 || index === 1;
                },
                display: function(context) {
                    const value = context.dataset.data[context.dataIndex];
                    const index = context.dataIndex;
                    return value >= 0 || index === 2;
                },
                display: function(context) {
                    const value = context.dataset.data[context.dataIndex];
                    const index = context.dataIndex;
                    return value >= 0 || index === 3;
                },
                display: function(context) {
                    const value = context.dataset.data[context.dataIndex];
                    const index = context.dataIndex;
                    return value >= 0 || index === 4;
                },
                anchor: "end",
                align: "end",
                color: "#000",
                font: {
                    weight: "bold"
                }
            },
            tooltip: {
                enabled: false
            },
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    display: false
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});

var singleDoctorNames = null;
var singleDoctorNamesLength = null;

var allDoctorNames = null;
var allDoctorNamesLength = null;

var doctorNameTarget = "";

function calculateAndSetVisual(){
    document.getElementById("doctorRatingBarChart").style.display = "none";
    document.getElementById("loadingspinner").style.display = "block";
    //console.log(allDoctorNames);
    //console.log(allDoctorNames[0].score);
    //console.log(allDoctorNames.length);
    let reviewScores = [0, 0, 0, 0, 0];
    let average = 0;
    let count = 0;
    if (doctorNameTarget == "") {
        for (let x = 0;x < allDoctorNames.length;x++){
            reviewScores[allDoctorNames[x].score] += 1;
            average += allDoctorNames[x].score
            count += 1;
        }
        average /= allDoctorNames.length
    } else {
        for (let x = 0;x < allDoctorNames.length;x++){
            if (allDoctorNames[x].name.toLowerCase() == doctorNameTarget.toLowerCase()){
                reviewScores[allDoctorNames[x].score] += 1;
                average += allDoctorNames[x].score
                count += 1;
            }
        }
        average /= allDoctorNames.length
    }
    ratingBarChart.data.datasets[0].data = reviewScores;
    ratingBarChart.update();
    document.getElementById("loadingspinner").style.display = "none";
    document.getElementById("doctorRatingBarChart").style.display = "block";
    document.getElementById("doctorAverageRating").innerHTML = "An average rating of "+average.toFixed(1);
    document.getElementById("doctorReviewCount").innerHTML = "Across "+String(count)+" reviews"

}
function addReviews() {
    reviewSectionID = document.getElementById("doctorFeedback")
    reviewSectionID.innerHTML = "";

    if (doctorNameTarget == "") {
        singleDoctorNames.forEach(review => {
            let iconPath = "";
            if (review.recommend == "Yes") {
                iconPath = "thumbsUp.png";
            } else {
                iconPath = "thumbsDown.png";
            }
            const htmlReviewBox = `
                    <div class="reviewBox row">
                        <div class="col reviewHeader">
                            <h3>${review.name}</h3>
                            <img id="thumbsIcon" src="${iconPath}">
                        </div>
                        <p class="reviewDescription">${review.feedback}</p>
                        <p class="reviewScore">Score: ${review.score}</p>
                    </div>
                `;
            reviewSectionID.innerHTML += htmlReviewBox;
        });
    } else {
        allDoctorNames.forEach(review => {
            if (review.name.toLowerCase() == doctorNameTarget.toLowerCase()){
                let iconPath = "";
                if (review.recommend == "Yes") {
                    iconPath = "thumbsUp.png";
                } else {
                    iconPath = "thumbsDown.png";
                }
                const htmlReviewBox = `
                        <div class="reviewBox row">
                            <div class="col reviewHeader">
                                <h3>${review.name}</h3>
                                <img id="thumbsIcon" src="${iconPath}">
                            </div>
                            <p class="reviewDescription">${review.feedback}</p>
                            <p class="reviewScore">Score: ${review.score}</p>
                        </div>
                    `;
                reviewSectionID.innerHTML += htmlReviewBox;
            }  
        });
    }
}

fetch("database.php?callFunction=singleDoctorReviews").then(response => response.json()).then(singleData => {
    singleDoctorNames = singleData;
    singleDoctorNamesLength = singleData.length;
    addReviews();
});

fetch("database.php?callFunction=allDoctorReviews").then(response => response.json()).then(allData => {
    allDoctorNames = allData;
    allDoctorNamesLength = allData.length;
    calculateAndSetVisual();
});

const suggestionsDiv = document.getElementById('searchSuggestions');

function doctorFieldChange(event){
    //console.log("typed");
    if (singleDoctorNames != null) {
        const doctorFieldInput = document.getElementById('doctorNameField');
        const doctorNameValue = doctorFieldInput.value.toLowerCase();

        suggestionsDiv.innerHTML = "";

        if (doctorNameValue != ""){
            let possibleDoctors = [];

            for (let x = 0;x < singleDoctorNamesLength;x++){
                if (singleDoctorNames[x].name.toLowerCase().includes(doctorNameValue)) {
                    possibleDoctors.push(singleDoctorNames[x]);
                }
            }

            for (let x = 0;x < possibleDoctors.length;x++) {
                const doctorNameSuggestionDiv = document.createElement('div');
                doctorNameSuggestionDiv.textContent = possibleDoctors[x].name;
                doctorNameSuggestionDiv.classList.add('suggestionText');
                doctorNameSuggestionDiv.addEventListener('click', () => {
                    doctorFieldInput.value = possibleDoctors[x].name;
                    suggestionsDiv.innerHTML = "";
                    doctorNameTarget = possibleDoctors[x].name;
                    calculateAndSetVisual();
                    addReviews();
                });
                suggestionsDiv.appendChild(doctorNameSuggestionDiv);
            }  

        } else {

        }
    }
}

doctorInputElement = document.getElementById("doctorNameField");
doctorInputElement.addEventListener("input", doctorFieldChange);
document.addEventListener("click", (e) => {
    if (e.target !== doctorInputElement) {
        suggestionsDiv.innerHTML = '';
    } else {
        doctorFieldChange(null);
    }
});

doctorClearInputElement = document.getElementById("doctorSearchClearButton");
doctorClearInputElement.addEventListener("click", (e) => {
    document.getElementById("doctorNameField").value="";
    doctorNameTarget = "";
    calculateAndSetVisual();
    addReviews();
});