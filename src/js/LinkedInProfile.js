export class LinkedInProfile {
  constructor(root = document) { this.root = root; }

  update() {
    this.root.querySelectorAll('a[href*="linkedin.com"][href*="marcoparenzan"]').forEach(link => {
      link.href = 'https://www.linkedin.com/in/marcoparenzan/';
      link.rel = 'noopener noreferrer';
    });
  }
}