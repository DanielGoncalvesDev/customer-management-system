const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); 

  const nome = form.elements.nome.value;
  const email = form.elements.email.value;
  const telefone = form.elements.telefone.value;

  const cliente = {
    nome,
    email,
    telefone,
  };

  console.log(cliente);
  
  form.reset();
});

async function enviarFormulario(event) {
  event.preventDefault();

  // Obtém os valores dos campos
  const nome = form.elements.nome.value;
  const email = form.elements.email.value;  
  const telefone = form.elements.telefone.value;

  const cliente = {
    nome,
    email,
    telefone,
  };

  try {
    const response = await fetch('http://localhost:3000/clientes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cliente),
    });
    if (response.ok) {
      console.log('Cliente enviado com sucesso!');
      form.reset();
    }
  } catch (error) {
    console.error('Erro ao enviar o cliente:', error);
  }
}

