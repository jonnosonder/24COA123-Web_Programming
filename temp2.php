<section id="doctorReviewSection" class="d-flex justify-content-center align-items-center">
  <div class="row" style="width: 90%; height: 100%; display: flex; justify-content: center; align-items: flex-start;">
    <h1 class="col-12 text-center">Doctor Reviews</h1>
    
    <!-- First Column: Doctor Info and Chart -->
    <div class="col-12 col-md-6 d-flex flex-column align-items-center" style="margin-right: 10px;">
      <div class="d-flex justify-content-center align-items-center" id="doctorInputDiv" style="margin-bottom: 15px;">
        <input type="text" id="doctorNameField" name="doctorName" class="form-control" style="max-width: 80%;"/>
        <span id="doctorSearchClearButton" onclick="document.getElementById('doctorNameField').value=''" style="cursor: pointer;">x</span>
        <button id="doctorSearchButton" class="btn btn-primary">
          <img class="searchIcon" src="searchIcon.png" alt="Search" />
        </button>
      </div>
      <p>Doctor: All Doctors</p>
      <canvas id="doctorRatingBarChart" width="80%" height="30%"></canvas>
      <p id="doctorAverageRating">An average rating of ...</p>
      <p id="doctorReviewCount">Across ... reviews</p>
    </div>
    
    <!-- Second Column: Feedback Section -->
    <div class="col-12 col-md-6 d-flex justify-content-center align-items-center customScroll" id="doctorFeedbackDiv">
      <!-- Feedback content here -->
    </div>
  </div>
</section>
