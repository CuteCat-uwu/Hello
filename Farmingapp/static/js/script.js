       // Mock data storage (in real app, this would be sent to backend)
        let farmers = [];

        // Form validation patterns
        const validationRules = {
            farmer_id: /^[A-Z0-9]{6,12}$/,
            name: /^[a-zA-Z\s]{2,50}$/,
            phoneNo: /^[6-9]\d{9}$/,
            region: /^[a-zA-Z\s]{2,30}$/,
            landSize: /^\d+(\.\d+)?$/
        };

        // Error messages
        const errorMessages = {
            farmer_id: 'Farmer ID should be 6-12 characters with letters and numbers only',
            name: 'Name should contain only letters and spaces (2-50 characters)',
            phoneNo: 'Please enter a valid 10-digit Indian mobile number',
            preferredLanguage: 'Please select your preferred language',
            region: 'Region should contain only letters and spaces (2-30 characters)',
            landSize: 'Land size must be a positive number (minimum 0.1 acres)'
        };

        // Get form elements
        const form = document.getElementById('registrationForm');
        const submitBtn = document.getElementById('submitBtn');
        const submitText = document.getElementById('submitText');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const successMessage = document.getElementById('successMessage');
        const errorMessage = document.getElementById('errorMessage');

        // Real-time validation for each field
        function setupRealTimeValidation() {
            const fields = ['farmer_id', 'name', 'phoneNo', 'preferredLanguage', 'region', 'landSize'];
            
            fields.forEach(fieldName => {
                const field = document.getElementById(fieldName);
                const errorDiv = document.getElementById(fieldName + 'Error');
                
                field.addEventListener('blur', () => validateField(fieldName));
                field.addEventListener('input', () => {
                    // Clear error state on input
                    field.classList.remove('invalid');
                    errorDiv.textContent = '';
                    errorDiv.classList.remove('error');
                });
            });
        }

        // Validate individual field
        function validateField(fieldName) {
            const field = document.getElementById(fieldName);
            const errorDiv = document.getElementById(fieldName + 'Error');
            const value = field.value.trim();

            // Check if required field is empty
            if (field.required && !value) {
                showFieldError(field, errorDiv, `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`);
                return false;
            }

            // Skip validation for empty optional fields
            if (!value && !field.required) {
                field.classList.remove('invalid', 'valid');
                return true;
            }

            // Special validation for dropdown
            if (fieldName === 'preferredLanguage') {
                if (!value) {
                    showFieldError(field, errorDiv, errorMessages[fieldName]);
                    return false;
                }
            }
            // Special validation for land size
            else if (fieldName === 'landSize') {
                const numValue = parseFloat(value);
                if (isNaN(numValue) || numValue < 0.1) {
                    showFieldError(field, errorDiv, errorMessages[fieldName]);
                    return false;
                }
            }
            // Pattern validation for other fields
            else if (validationRules[fieldName] && !validationRules[fieldName].test(value)) {
                showFieldError(field, errorDiv, errorMessages[fieldName]);
                return false;
            }

            // Check for duplicate farmer ID
            if (fieldName === 'farmer_id' && farmers.some(f => f.farmer_id === value)) {
                showFieldError(field, errorDiv, 'This Farmer ID is already registered');
                return false;
            }

            // Check for duplicate phone number
            if (fieldName === 'phoneNo' && farmers.some(f => f.phoneNo === value)) {
                showFieldError(field, errorDiv, 'This phone number is already registered');
                return false;
            }

            // Field is valid
            showFieldSuccess(field, errorDiv);
            return true;
        }

        function showFieldError(field, errorDiv, message) {
            field.classList.add('invalid');
            field.classList.remove('valid');
            errorDiv.textContent = message;
            errorDiv.classList.add('error');
            errorDiv.classList.remove('success');
        }

        function showFieldSuccess(field, errorDiv) {
            field.classList.add('valid');
            field.classList.remove('invalid');
            errorDiv.textContent = '';
            errorDiv.classList.remove('error');
        }

        // Validate entire form
        function validateForm() {
            const fields = ['farmer_id', 'name', 'phoneNo', 'preferredLanguage', 'region', 'landSize'];
            let isValid = true;

            fields.forEach(fieldName => {
                if (!validateField(fieldName)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        // Show notification
        function showNotification(message, type = 'success') {
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        // Handle form submission
/*        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Hide previous messages
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';

            // Validate form
            if (!validateForm()) {
                errorMessage.style.display = 'block';
                errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            // Show loading state
            submitBtn.disabled = true;
            loadingSpinner.style.display = 'inline-block';
            submitText.textContent = 'Registering...';

            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            try {
                // Get form data
                const formData = new FormData(form);
                const farmerData = {
                    farmerId: formData.get('farmerId'),
                    name: formData.get('name'),
                    phoneNo: formData.get('phoneNo'),
                    preferredLanguage: formData.get('preferredLanguage'),
                    region: formData.get('region'),
                    landSize: parseFloat(formData.get('landSize')),
                    registrationDate: new Date().toISOString()
                };

                // In real application, this would be an API call
                farmers.push(farmerData);
                
                // Store in localStorage for persistence
                localStorage.setItem('farmers', JSON.stringify(farmers));

                // Show success
                successMessage.style.display = 'block';
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Show notification
                showNotification(`Welcome ${farmerData.name}! Your registration was successful.`);

                // Reset form after short delay
                setTimeout(() => {
                    form.reset();
                    // Remove validation classes
                    document.querySelectorAll('.form-input, .form-select').forEach(field => {
                        field.classList.remove('valid', 'invalid');
                    });
                    document.querySelectorAll('.validation-message').forEach(msg => {
                        msg.textContent = '';
                        msg.classList.remove('error', 'success');
                    });
                    successMessage.style.display = 'none';
                }, 3000);

            } catch (error) {
                console.error('Registration error:', error);
                errorMessage.textContent = 'Registration failed. Please try again.';
                errorMessage.style.display = 'block';
                showNotification('Registration failed. Please try again.', 'error');
            } finally {
                // Reset loading state
                submitBtn.disabled = false;
                loadingSpinner.style.display = 'none';
                submitText.textContent = 'Register Now';
            }
        }); */

        // Format phone number input
        document.getElementById('phoneNo').addEventListener('input', function(e) {
            // Remove any non-digit characters
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 10 digits
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            
            e.target.value = value;
        });

        // Format land size input
        document.getElementById('landSize').addEventListener('input', function(e) {
            // Allow only numbers and one decimal point
            let value = e.target.value;
            const regex = /^\d*\.?\d*$/;
            
            if (!regex.test(value)) {
                e.target.value = value.slice(0, -1);
            }
        });

        // Capitalize name input
        document.getElementById('name').addEventListener('input', function(e) {
            // Capitalize first letter of each word
            let words = e.target.value.split(' ');
            words = words.map(word => 
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            );
            e.target.value = words.join(' ');
        });

        // Mock function for login (in real app, this would navigate to login page)
        function showLoginForm() {
            alert('Login functionality would be implemented here.\nFor demo purposes, this farmer registration system is standalone.');
        }

        // Load existing farmers from localStorage on page load
        window.addEventListener('load', function() {
            const storedFarmers = localStorage.getItem('farmers');
            if (storedFarmers) {
                farmers = JSON.parse(storedFarmers);
            }
            
            // Setup real-time validation
            setupRealTimeValidation();
        });

        // Add notification styles if not already present
        if (!document.querySelector('.notification-styles')) {
            const style = document.createElement('style');
            style.className = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    padding: 1rem 1.5rem;
                    border-radius: 0.75rem;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                    border-left: 4px solid #16a34a;
                    z-index: 1000;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    max-width: 350px;
                    font-size: 0.875rem;
                    font-weight: 500;
                }
                
                .notification.show {
                    transform: translateX(0);
                }
                
                .notification.error {
                    border-left-color: #dc2626;
                    color: #dc2626;
                }
                
                .notification.success {
                    border-left-color: #16a34a;
                    color: #16a34a;
                }
            `;
            document.head.appendChild(style);
        }