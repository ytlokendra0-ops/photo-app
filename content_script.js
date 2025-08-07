function getRandomValue(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateData(inputType, inputName) {
  const firstNames = ['John', 'Jane', 'Peter', 'Mary', 'David', 'Susan'];
  const lastNames = ['Smith', 'Jones', 'Williams', 'Brown', 'Davis', 'Miller'];
  const domains = ['example.com', 'test.com', 'gmail.com', 'yahoo.com'];

  if (inputName.includes('email')) {
    return `${getRandomValue(firstNames).toLowerCase()}.${getRandomValue(lastNames).toLowerCase()}@${getRandomValue(domains)}`;
  }
  if (inputName.includes('first') && inputName.includes('name')) {
    return getRandomValue(firstNames);
  }
  if (inputName.includes('last') && inputName.includes('name')) {
    return getRandomValue(lastNames);
  }
  if (inputName.includes('name')) {
    return `${getRandomValue(firstNames)} ${getRandomValue(lastNames)}`;
  }
  if (inputName.includes('phone') || inputName.includes('tel')) {
    return Math.random().toString().slice(2,12);
  }

  switch (inputType) {
    case 'text':
      return 'Lorem Ipsum';
    case 'email':
      return `${getRandomValue(firstNames).toLowerCase()}.${getRandomValue(lastNames).toLowerCase()}@${getRandomValue(domains)}`;
    case 'password':
      return 'password123';
    case 'tel':
      return Math.random().toString().slice(2,12);
    case 'url':
      return 'https://www.example.com';
    case 'textarea':
      return 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
    default:
      return 'Lorem Ipsum';
  }
}


function fillForms() {
  const inputs = document.querySelectorAll('input, textarea, select');

  inputs.forEach(input => {
    const inputType = input.type;
    const inputName = input.name.toLowerCase();

    switch (inputType) {
      case 'text':
      case 'email':
      case 'password':
      case 'tel':
      case 'url':
        input.value = generateData(inputType, inputName);
        break;
      case 'textarea':
        input.value = generateData(inputType, inputName);
        break;
      case 'checkbox':
      case 'radio':
        input.checked = Math.random() > 0.5;
        break;
      case 'select-one':
        const options = input.querySelectorAll('option');
        if (options.length > 0) {
          const randomIndex = Math.floor(Math.random() * options.length);
          input.selectedIndex = randomIndex;
        }
        break;
    }
  });
}

fillForms();
