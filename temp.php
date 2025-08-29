<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Autocomplete Example</title>
  <style>
    #suggestions {
      border: 1px solid #ccc;
      max-height: 150px;
      overflow-y: auto;
      position: absolute;
      background-color: white;
      width: 200px;
    }
    .suggestion-item {
      padding: 8px;
      cursor: pointer;
    }
    .suggestion-item:hover {
      background-color: #f0f0f0;
    }
  </style>
</head>
<body>

  <input type="text" id="myInput" placeholder="Start typing..." autocomplete="off" />
  <div id="suggestions"></div>

  <script>
    const input = document.getElementById('myInput');
    const suggestionsBox = document.getElementById('suggestions');

    // Sample data
    const suggestions = ["Apple", "Banana", "Blueberry", "Cherry", "Coconut", "Grape", "Orange", "Peach", "Strawberry"];

    input.addEventListener('input', () => {
      const query = input.value.toLowerCase();
      suggestionsBox.innerHTML = '';

      if (query === '') return;

      const filtered = suggestions.filter(item => item.toLowerCase().includes(query));

      filtered.forEach(suggestion => {
        const div = document.createElement('div');
        div.textContent = suggestion;
        div.classList.add('suggestion-item');
        div.addEventListener('click', () => {
          input.value = suggestion;
          suggestionsBox.innerHTML = '';
        });
        suggestionsBox.appendChild(div);
      });
    });

    // Optional: Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
      if (e.target !== input) {
        suggestionsBox.innerHTML = '';
      }
    });
  </script>

</body>
</html>
