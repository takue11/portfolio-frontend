// Smooth scrolling for navbar links
$(document).ready(function () {
    $('.navbar-nav a').on('click', function(event) {
      if (this.hash !== "") {
        event.preventDefault();
        var hash = this.hash;
        $('html, body').animate(
          {
            scrollTop: $(hash).offset().top - 70,
          },
          700
        );
      }
    });
  });
  
  // Project category toggling
  function showCategory(category) {
    $('#project-lists').show();
    $('.project-category-list').hide();
    if (category === 'ml') {
      $('#ml-projects').show();
    } else if (category === 'da') {
      $('#da-projects').show();
    } else if (category === 'backend') {
      $('#backend-projects').show();
    } else if (category === 'fullstack') {
      $('#fullstack-projects').show();
    }
    // Scroll to project lists
    $('html, body').animate(
      {
        scrollTop: $('#project-lists').offset().top - 70,
      },
      600
    );
  }