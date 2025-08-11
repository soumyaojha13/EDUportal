document.addEventListener('DOMContentLoaded', function() {
    // Select alumni to chat with
    const alumniCards = document.querySelectorAll('.alumni-card');
    alumniCards.forEach(card => {
      card.addEventListener('click', function() {
        // Remove active class from all cards
        alumniCards.forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        this.classList.add('active');
        
        // In a real implementation, this would fetch the alumni's chat history and profile
        const alumniName = this.querySelector('h4').textContent;
        document.querySelector('.current-chat-info h3').textContent = alumniName;
        
        // Update profile sidebar (in a real app, this would be fetched from a database)
        updateProfileSidebar(alumniName);
      });
    });
  
    // Send message functionality
    const messageInput = document.querySelector('.message-input textarea');
    const sendButton = document.querySelector('.send-message');
    
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  
    function sendMessage() {
      const messageText = messageInput.value.trim();
      if (messageText) {
        const messageContainer = document.querySelector('.message-container');
        const newMessage = document.createElement('div');
        newMessage.className = 'message sent';
        newMessage.innerHTML = `
          <p>${messageText}</p>
          <span class="timestamp">Just now</span>
        `;
        messageContainer.appendChild(newMessage);
        messageInput.value = '';
        
        // Scroll to bottom
        messageContainer.scrollTop = messageContainer.scrollHeight;
        
        // In a real implementation, this would send the message to a server
      }
    }
  
    // Filter alumni
    const searchInput = document.querySelector('.search-filter input');
    const industryFilter = document.getElementById('industry-filter');
    const yearFilter = document.getElementById('graduation-year');
    
    [searchInput, industryFilter, yearFilter].forEach(element => {
      element.addEventListener('change', filterAlumni);
    });
  
    function filterAlumni() {
      const searchTerm = searchInput.value.toLowerCase();
      const industry = industryFilter.value;
      const year = yearFilter.value;
      
      alumniCards.forEach(card => {
        const name = card.querySelector('h4').textContent.toLowerCase();
        const company = card.querySelector('p').textContent.toLowerCase();
        const gradYear = card.querySelector('.grad-year').textContent;
        
        const matchesSearch = name.includes(searchTerm) || company.includes(searchTerm);
        // In a real implementation, you would check against actual industry/year data
        
        if (matchesSearch) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }
  
    // Simulated function to update profile sidebar
    function updateProfileSidebar(alumniName) {
      // In a real implementation, this would fetch data from a server
      const profileHeader = document.querySelector('.profile-header');
      profileHeader.querySelector('h3').textContent = alumniName;
      
      // Update other profile details similarly
    }
  });