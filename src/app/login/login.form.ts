/**
 * Définition du formulaire de connexion au format JSON Form.io.
 */
export const LOGIN_FORM = {
  title: 'Connexion',
  type: 'form',
  components: [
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
        required: true
      },
      validateOn: 'blur',
      customDefaultValue: '',
      calculateValue: '',
      allowMultipleMasks: false,
      clearOnHide: true,
      protected: true
    },
    {
      type: 'button',
      label: 'Se connecter',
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
