// set an event handler to the button
document.getElementById('post-btn').addEventListener('click', function () {
  //  get the text in text area
  const getText = document.getElementById('main-input');
  const newComment = getText.value;
  // get the parent node where to publish comment
  const commentContainer = document.getElementById('comment-container');
  // create a comment paragraph
  const createComment = document.createElement('p');
  createComment.innerText = newComment;
  createComment.classList.add('comment');
  // appendChild to parent
  commentContainer.appendChild(createComment);
  //set clean text area
  getText.value = '';
 
});
