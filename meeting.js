const meetingDialog = document.getElementById('meeting-dialog');
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => meetingDialog.showModal()));
document.getElementById('meeting-close').addEventListener('click', () => meetingDialog.close());
meetingDialog.addEventListener('click', event => { if (event.target === meetingDialog) meetingDialog.close(); });
