$(document).ready(function () {
  const url = 'http://localhost:5000/';

  function getPasswordRules(password) {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[^A-Za-z0-9]/.test(password)
    };
  }

  function updatePasswordStrength(password) {
    const rules = getPasswordRules(password);
    const passed = Object.values(rules).filter(Boolean).length;
    const meter = $('#passwordStrengthMeter');
    const text = $('#passwordStrengthText');
    const rulesList = {
      length: $('#rule-length'),
      uppercase: $('#rule-uppercase'),
      lowercase: $('#rule-lowercase'),
      number: $('#rule-number'),
      special: $('#rule-special')
    };

    Object.entries(rules).forEach(([key, valid]) => {
      rulesList[key].toggleClass('text-success', valid).toggleClass('text-muted', !valid);
    });

    let score = 0;
    if (rules.length) score += 1;
    if (rules.uppercase) score += 1;
    if (rules.lowercase) score += 1;
    if (rules.number) score += 1;
    if (rules.special) score += 1;

    let color = '#ef4444';
    let label = 'Weak';
    if (score >= 4) {
      color = '#16a34a';
      label = 'Strong';
    } else if (score >= 2) {
      color = '#f59e0b';
      label = 'Medium';
    }

    meter.css({
      background: `linear-gradient(90deg, ${color} 0%, ${color} ${score * 20}%, #e5e7eb ${score * 20}%, #e5e7eb 100%)`
    });
    text.text(`Password strength: ${label}`).css('color', color);

    return passed >= 5;
  }

  $('#password').on('input', function () {
    updatePasswordStrength($(this).val());
  });

  $('#togglePassword').on('click', function () {
    const input = $('#password');
    const icon = $('#eyeIcon');
    const isPassword = input.attr('type') === 'password';
    input.attr('type', isPassword ? 'text' : 'password');
    icon.toggleClass('text-muted', !isPassword);
  });

  // If already logged in, redirect away
  if (localStorage.getItem('token')) {
    const role = localStorage.getItem('role');
    window.location.href = role === 'admin' ? 'admin-dashboard.html' : 'home.html';
    return;
  }

  // jQuery Validation Module for Registration Form
  $('#registerForm').validate({
    rules: {
      firstName: {
        required: true,
        minlength: 2
      },
      lastName: {
        required: true,
        minlength: 2
      },
      email: {
        required: true,
        email: true
      },
      password: {
        required: true,
        minlength: 8,
        strongPassword: true
      }
    },
    messages: {
      firstName: {
        required: "Please enter your first name.",
        minlength: "First name must be at least 2 characters long."
      },
      lastName: {
        required: "Please enter your last name.",
        minlength: "Last name must be at least 2 characters long."
      },
      email: {
        required: "Please enter your email address.",
        email: "Please provide a valid email format (e.g., name@example.com)."
      },
      password: {
        required: "Please provide a password.",
        minlength: "Your password must be at least 8 characters long.",
        strongPassword: "Password must include uppercase, lowercase, number, and special character."
      }
    },
    errorElement: "small",
    errorClass: "text-danger d-block mt-1 font-weight-bold",
    
    // Highlight inputs on validation exception
    highlight: function(element) {
      $(element).addClass('is-invalid').removeClass('is-valid');
    },
    // Clear highlight states once valid data is entered
    unhighlight: function(element) {
      $(element).removeClass('is-invalid').addClass('is-valid');
    },

    // Runs automatically ONLY when all fields pass validation rules
    submitHandler: function(form) {
      if (!updatePasswordStrength($('#password').val())) {
        Swal.fire({ icon: 'warning', text: 'Please meet the password requirements before continuing.' });
        return;
      }
      const firstName = $('#firstname').val().trim();
      const lastName = $('#lastname').val().trim();
      const email = $('#email').val().trim();
      const password = $('#password').val();

      $.ajax({
        method: 'POST',
        url: `${url}api/v1/register`,
        data: JSON.stringify({ firstName, lastName, email, password }),
        processData: false,
        contentType: 'application/json; charset=utf-8',
        dataType: 'json',
        success: function (data) {
          Swal.fire({
            icon: 'success',
            text: data?.message || 'Registration successful!'
          });

          setTimeout(() => {
            window.location.href = 'login.html';
          }, 800);
        },
        error: function (error) {
          Swal.fire({
            icon: 'error',
            text: error.responseJSON?.message || 'Registration failed.'
          });
        }
      });
    }
  });

  $.validator.addMethod('strongPassword', function (value) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(value);
  }, '');
});