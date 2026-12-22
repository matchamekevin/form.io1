/**
 * Configuration partagée des formulaires Form.io (langue française, alertes désactivées).
 * Les erreurs sont affichées via les messages inline du renderer + nos bannières de statut.
 */
export const FORMIO_OPTIONS = {
  noAlerts: true,
  disableAlerts: true,
  i18n: {
    language: 'fr',
    fr: {
      required: 'Ce champ est obligatoire.',
      minLength: '{{field}} doit contenir au moins {{length}} caractères.',
      maxLength: '{{field}} doit contenir au maximum {{length}} caractères.',
      pattern: '{{field}} n’a pas un format valide.',
      invalid_email: 'Veuillez saisir une adresse e-mail valide.',
      submitError: 'Veuillez corriger les erreurs avant de continuer.',
      error: 'Veuillez corriger les erreurs ci-dessous avant de soumettre.'
    }
  }
};

export const FORMIO_RENDER_OPTIONS = { language: 'fr' };
