/* Lima Virtual Cursos — cadastro institucional dos cursos certificados.
 * Não usar carga horária inferida. Cursos sem carga homologada ficam bloqueados.
 */
(function (root) {
  'use strict';
  const courses = Object.freeze({
    'inteligencia-artificial-estendida': Object.freeze({
      id: 'inteligencia-artificial-estendida',
      title: 'Inteligência Artificial Estendida',
      workloadHours: 80,
      institution: 'Lima Virtual Cursos',
      deployment: 'lvc',
      validationPath: '../validar-certificado.html',
      validationPath: '../validar-certificado.html',
      status: 'configured'
    }),
    'ia-aplicada-aos-negocios': Object.freeze({
      id: 'ia-aplicada-aos-negocios',
      title: 'Inteligência Artificial Aplicada aos Negócios',
      workloadHours: 40,
      institution: 'Lima Virtual Cursos',
      deployment: 'lvc',
      validationPath: '../validar-certificado.html',
      status: 'configured'
    }),
    'desenvolvimento-web-com-ia': Object.freeze({
      id: 'desenvolvimento-web-com-ia',
      title: 'Desenvolvimento Web com IA',
      workloadHours: 100,
      institution: 'Lima Virtual Cursos',
      deployment: 'lvc',
      validationPath: '../validar-certificado.html',
      status: 'configured'
    }),
    'swiri-academy-20h': Object.freeze({
      id: 'swiri-academy-20h',
      title: 'SWIRI Academy',
      workloadHours: 20,
      institution: 'Academia Lima Virtual',
      deployment: 'separate',
      status: 'separate_environment'
    })
  });
  root.LVC_CERTIFICATE_COURSES = courses;
})(window);
