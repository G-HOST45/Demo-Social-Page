document.addEventListener('DOMContentLoaded', function() {
  var postButton = document.getElementById('post-button');
  if (postButton) {
    postButton.addEventListener('click', function() {
      alert('Your post was submitted!');
    });
  }
  var likeButton = document.getElementById('like-button');
  if (likeButton) {
    likeButton.addEventListener('click', function() {
      alert('You liked this post!');
      likeButton.textContent = 'Liked!';
      likeButton.style.backgroundColor = 'green';
    });
  }
  var sendMessageButton = document.getElementById('send-message-button');
  if (sendMessageButton) {
    sendMessageButton.addEventListener('click', function() {
      alert('Message sent!');
      var messageText = document.querySelector('#message-input-box textarea');
      if (messageText) {
        messageText.value = '';
      }
    });
  }
});