invGomb = document.getElementById('invGomb');
fejlesztesekGomb = document.getElementById('fejlesztesekGomb');
const inventoryModal = document.getElementById('inv');
const fejlesztesekModal = document.getElementById('fejlesztesek');
invGomb.addEventListener('click', () => {
  inventoryModal.showModal();
})
fejlesztesekGomb.addEventListener('click', () => {
  fejlesztesekModal.showModal();
})
