function createWorld() {
    // Получаем значение из поля ввода
    const worldName = document.getElementById('worldName').value.trim();
    
    // Проверяем, что поле не пустое
    if (!worldName) {
        alert('Пожалуйста, введите название мира');
        return;
    }

    // Получаем список существующих миров
    const worldList = document.getElementById('world-list');
    const worlds = worldList.getElementsByTagName('li');

    // Проверяем существование мира
    for (let i = 0; i < worlds.length; i++) {
        if (worlds[i].textContent.toLowerCase() === worldName.toLowerCase()) {
            alert('Мир с таким названием уже существует!');
            return;
        }
    }

    // Создаем новый элемент списка
    const listItem = document.createElement('li');
    listItem.textContent = worldName;

    // Добавляем элемент в список
    worldList.appendChild(listItem);

    // Очищаем поле ввода
    document.getElementById('worldName').value = '';
}