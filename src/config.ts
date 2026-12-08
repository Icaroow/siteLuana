// ===============================================
//  Edite aqui os dados do site
//  Atenção: este arquivo vai para o GitHub. Não coloque
//  senhas, tokens ou dados que não devam ser públicos.
// ===============================================

export const site = {
  nome: 'Luana Mendes',
  profissao: 'Fisioterapeuta',
  especialidade: 'Pilates',
  cidade: 'Parauapebas, PA',

  // Registro profissional, ex.: 'CREFITO-12/123456-F'.
  // Aparece no rodapé quando preenchido.
  crefito: '',

  // Número no formato internacional, só dígitos: 55 + DDD + número
  // Ex.: 5594991234567
  whatsapp: '5594900000000',
  mensagemWhatsapp: 'Olá, Luana! Vi seu site e gostaria de agendar uma aula de pilates.',

  // Canal para pedidos sobre dados pessoais (LGPD).
  // Pode ser um e-mail; se ficar vazio, a política indica o WhatsApp.
  emailPrivacidade: '',

  // Deixe vazio ('') para esconder
  instagram: '',

  // Data da última revisão da Política de Privacidade
  privacidadeAtualizadaEm: '08/12/2026',
};

const somenteDigitos = site.whatsapp.replace(/\D/g, '');

export const whatsappLink = `https://wa.me/${somenteDigitos}?text=${encodeURIComponent(
  site.mensagemWhatsapp,
)}`;

export const instagramUsuario = site.instagram.replace(/^@/, '').replace(/[^\w.]/g, '');
