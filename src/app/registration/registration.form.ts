/**
 * Définition du formulaire d'inscription au format JSON Form.io.
 * Ce JSON décrit la structure du formulaire (champs, validations, libellés).
 */
export const REGISTRATION_FORM = {
  title: 'Inscription',
  type: 'form',
  components: [
    {
      type: 'textfield',
      input: true,
      tableView: true,
      inputType: 'text',
      label: 'Prénom',
      key: 'firstName',
      placeholder: 'Ex. Jean',
      tooltip: '',
      required: true,
      validate: {
        required: true,
        custom: "valid = (!input || /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\\s'-]{1,49}$/.test(input.trim())) ? true : 'Le prénom doit contenir entre 2 et 50 lettres (espaces, apostrophes et tirets acceptés).';"
      },
      validateOn: 'blur',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true
    },
    {
      type: 'textfield',
      input: true,
      tableView: true,
      inputType: 'text',
      label: 'Nom',
      key: 'lastName',
      placeholder: 'Ex. Dupont',
      tooltip: '',
      required: true,
      validate: {
        required: true,
        custom: "valid = (!input || /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\\s'-]{1,49}$/.test(input.trim())) ? true : 'Le nom doit contenir entre 2 et 50 lettres (espaces, apostrophes et tirets acceptés).';"
      },
      validateOn: 'blur',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true
    },
    {
      type: 'email',
      input: true,
      tableView: true,
      inputType: 'email',
      label: 'E-mail',
      key: 'email',
      placeholder: 'jean.dupont@example.com',
      tooltip: '',
      required: true,
      validate: {
        required: true
      },
      validateOn: 'blur',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true
    },
    {
      type: 'password',
      input: true,
      tableView: false,
      inputType: 'password',
      label: 'Mot de passe',
      key: 'password',
      placeholder: '••••••••',
      tooltip: '',
      required: true,
      validate: {
        required: true,
        minLength: 8,
        custom: "valid = (!input || input.length < 8 || (/[A-Za-zÀ-ÿ]/.test(input) && /[0-9]/.test(input))) ? true : 'Le mot de passe doit contenir au moins une lettre et un chiffre.';"
      },
      validateOn: 'blur',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true,
      protected: true
    },
    {
      type: 'password',
      input: true,
      tableView: false,
      inputType: 'password',
      label: 'Confirmer le mot de passe',
      key: 'confirmPassword',
      placeholder: '••••••••',
      tooltip: '',
      required: true,
      validate: {
        required: true,
        custom: "valid = (!input || input === data.password) ? true : 'Les mots de passe ne correspondent pas.';"
      },
      validateOn: 'blur',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true,
      protected: true
    },
    {
      type: 'checkbox',
      input: true,
      tableView: true,
      label: "J'accepte les conditions d'utilisation et la politique de confidentialité",
      key: 'acceptTerms',
      tooltip: '',
      required: true,
      validate: {
        required: true
      },
      validateOn: 'change',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true
    },
    {
      type: 'button',
      label: "Créer mon compte",
      key: 'submit',
      size: 'md',
      block: true,
      action: 'submit',
      theme: 'primary'
    }
  ],
  database: {
    collection: 'inscriptions'
  },
  access: [],
  submissionAccess: []
};
