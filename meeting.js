const meetingDialog = document.getElementById('meeting-dialog');
const meetingForm = document.getElementById('meeting-form');
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => meetingDialog.showModal()));
document.getElementById('meeting-close').addEventListener('click', () => meetingDialog.close());
meetingDialog.addEventListener('click', event => { if (event.target === meetingDialog) meetingDialog.close(); });
meetingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!meetingForm.reportValidity()) return;
  const values = new FormData(meetingForm);
  const body = `Name: ${values.get('name')}\nEmail: ${values.get('email')}\n\n${values.get('message')}`;
  window.location.href = `mailto:yashwork9891@gmail.com?subject=${encodeURIComponent('New portfolio message')}&body=${encodeURIComponent(body)}`;
});
