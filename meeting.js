const meetingDialog = document.getElementById('meeting-dialog');
const meetingForm = document.getElementById('meeting-form');
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => meetingDialog.showModal()));
document.getElementById('meeting-close').addEventListener('click', () => meetingDialog.close());
meetingDialog.addEventListener('click', event => { if (event.target === meetingDialog) meetingDialog.close(); });
meetingForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!meetingForm.reportValidity()) return;
  const details = Array.from(new FormData(meetingForm), ([key, value]) => `${key}: ${value || 'Not provided'}`).join('\n');
  const subject = encodeURIComponent('Project meeting enquiry');
  const body = encodeURIComponent(`Hi Yash,\n\nI would like to discuss a project.\n\n${details}\n\nThank you!`);
  window.location.href = `mailto:yashwork9891@gmail.com?subject=${subject}&body=${body}`;
});
