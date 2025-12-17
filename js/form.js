/**
 * BATINOVA - Form Validation & Submission
 * Handles contact form validation and EmailJS integration
 */

(function() {
    'use strict';

    const form = document.getElementById('devis-form');
    const submitBtn = document.getElementById('submit-btn');
    const successMessage = document.getElementById('success-message');

    if (!form) return;

    /**
     * Validation Rules
     */
    const validators = {
        nom: {
            validate: (value) => value.trim().length >= 2,
            message: 'Veuillez entrer votre nom complet (minimum 2 caractères)'
        },
        telephone: {
            validate: (value) => {
                const cleaned = value.replace(/\s/g, '');
                return /^(0[1-9])([0-9]{8})$/.test(cleaned);
            },
            message: 'Numéro de téléphone invalide (format: 06 12 34 56 78)'
        },
        email: {
            validate: (value) => {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: 'Adresse email invalide'
        },
        codePostal: {
            validate: (value) => /^[0-9]{5}$/.test(value),
            message: 'Code postal invalide (5 chiffres requis)'
        },
        ville: {
            validate: (value) => value.trim().length >= 2,
            message: 'Veuillez entrer votre ville'
        },
        typeProjet: {
            validate: (value) => value !== '',
            message: 'Veuillez sélectionner un type de projet'
        },
        description: {
            validate: (value) => value.trim().length >= 10,
            message: 'Description trop courte (minimum 10 caractères)'
        },
        rgpd: {
            validate: (element) => element.checked,
            message: 'Vous devez accepter la politique de confidentialité'
        }
    };

    /**
     * Validate Single Field
     */
    function validateField(fieldName, showError = true) {
        const field = document.getElementById(fieldName);
        const errorElement = document.getElementById(`error-${fieldName}`);
        const validator = validators[fieldName];

        if (!field || !validator) return true;

        let isValid;
        if (fieldName === 'rgpd') {
            isValid = validator.validate(field);
        } else {
            isValid = validator.validate(field.value);
        }

        if (showError) {
            if (isValid) {
                field.classList.remove('error');
                if (errorElement) errorElement.textContent = '';
            } else {
                field.classList.add('error');
                if (errorElement) errorElement.textContent = validator.message;
            }
        }

        return isValid;
    }

    /**
     * Validate Entire Form
     */
    function validateForm() {
        let isValid = true;

        Object.keys(validators).forEach(fieldName => {
            if (!validateField(fieldName, true)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Real-time Validation
     */
    Object.keys(validators).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (!field) return;

        if (fieldName === 'rgpd') {
            field.addEventListener('change', () => validateField(fieldName));
        } else {
            field.addEventListener('blur', () => validateField(fieldName));
            field.addEventListener('input', () => {
                // Clear error on input
                if (field.classList.contains('error')) {
                    validateField(fieldName);
                }
            });
        }
    });

    /**
     * Get Form Data
     */
    function getFormData() {
        const formData = new FormData(form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            if (key !== 'honeypot' && key !== 'photos') {
                data[key] = value;
            }
        }

        // Format phone number (remove spaces)
        if (data.telephone) {
            data.telephone = data.telephone.replace(/\s/g, '');
        }

        return data;
    }

    /**
     * Send Email via EmailJS
     */
    async function sendEmail(formData) {
        // Check if EmailJS is available
        if (typeof emailjs === 'undefined') {
            console.error('EmailJS not loaded');
            throw new Error('Service d\'envoi non disponible. Veuillez réessayer plus tard.');
        }

        // EmailJS configuration
        const serviceID = 'YOUR_SERVICE_ID'; // À remplacer
        const templateID = 'YOUR_TEMPLATE_ID'; // À remplacer

        // Template parameters matching your EmailJS template
        const templateParams = {
            from_name: formData.nom,
            from_email: formData.email,
            from_phone: formData.telephone,
            code_postal: formData.codePostal,
            ville: formData.ville,
            type_projet: formData.typeProjet,
            surface: formData.surface || 'Non précisé',
            budget: formData.budget || 'Non précisé',
            description: formData.description,
            delais: formData.delais || 'Non précisé',
            to_email: 'contact@batinovaservice.fr'
        };

        try {
            const response = await emailjs.send(serviceID, templateID, templateParams);
            console.log('Email sent successfully:', response);
            return response;
        } catch (error) {
            console.error('EmailJS error:', error);
            throw error;
        }
    }

    /**
     * Send Confirmation Email to Client
     */
    async function sendConfirmationEmail(formData) {
        if (typeof emailjs === 'undefined') return;

        const confirmationTemplateID = 'YOUR_CONFIRMATION_TEMPLATE_ID'; // À remplacer
        const serviceID = 'YOUR_SERVICE_ID'; // À remplacer

        const templateParams = {
            to_name: formData.nom,
            to_email: formData.email,
            type_projet: formData.typeProjet
        };

        try {
            await emailjs.send(serviceID, confirmationTemplateID, templateParams);
            console.log('Confirmation email sent');
        } catch (error) {
            console.error('Confirmation email error:', error);
            // Don't throw - confirmation email failure shouldn't block the main flow
        }
    }

    /**
     * Show Loading State
     */
    function setLoadingState(isLoading) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        if (isLoading) {
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline-flex';
        } else {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    }

    /**
     * Show Success Message
     */
    function showSuccess() {
        form.style.display = 'none';
        successMessage.style.display = 'block';

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /**
     * Show Error Message
     */
    function showError(message) {
        alert(`Erreur lors de l'envoi du formulaire:\n\n${message}\n\nVeuillez réessayer ou nous contacter directement au 01 23 45 67 89`);
    }

    /**
     * Form Submission Handler
     */
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Check honeypot (anti-spam)
        const honeypot = form.querySelector('input[name="honeypot"]');
        if (honeypot && honeypot.value !== '') {
            console.log('Spam detected');
            return;
        }

        // Validate form
        if (!validateForm()) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Get form data
        const formData = getFormData();

        // Set loading state
        setLoadingState(true);

        try {
            // Send email
            await sendEmail(formData);

            // Send confirmation email to client
            await sendConfirmationEmail(formData);

            // Show success message
            showSuccess();

            // Reset form
            form.reset();

            // Track conversion (if analytics are set up)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    'event_category': 'Form',
                    'event_label': 'Devis Request'
                });
            }

        } catch (error) {
            console.error('Form submission error:', error);
            showError(error.message || 'Une erreur est survenue. Veuillez réessayer.');
        } finally {
            setLoadingState(false);
        }
    });

    /**
     * Alternative: Formspree Integration
     * Uncomment this section if you want to use Formspree instead of EmailJS
     */
    /*
    async function sendViaFormspree(formData) {
        const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORM_ID'; // À remplacer

        const response = await fetch(formspreeEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error('Erreur lors de l\'envoi du formulaire');
        }

        return response.json();
    }
    */

})();
