// Datas do ciclo de ingresso em 2027. Para atualizar o site, mexa só neste arquivo.
// Formato: [faculdade, tipo, início, fim ou '', nome, observação, extra]
// extra = 1 esconde a linha até a pessoa marcar "Mostrar 2ª chamada em diante".
window.TIPOS={isencao:'Isenção de taxa',inscricao:'Inscrição',prova:'Prova',lista:'Locais e listas',resultado:'Resultado e chamadas',matricula:'Matrícula'};

// Quem organiza a prova. Cada faculdade diz a sua em "bancas"; Quem tem [] organiza a própria prova ou usa outra banca.
window.BANCAS={enem:'Enem',fuvest:'Fuvest',vunesp:'Vunesp',unicamp:'Unicamp'};

// Taxa de inscrição cheia deste ciclo, em reais: [valor, observação, fonte que ainda não está em "fontes"]. Onde muda por curso, é a de Medicina.
window.TAXAS={enem:[85],sisu:[0,'usa a nota do Enem'],enemusp:[50],enemunicamp:[50],provao:[0],usp:[228,'',['Taxa, Quero Bolsa','https://querobolsa.com.br/revista/qual-e-o-valor-da-inscricao-da-fuvest-2027']],unicamp:[230],unesp:[225],unifesp:[162],famerp:[194],famema:[210],ita:[195,'',['Taxa, Blog do Vestibular','https://www.blogdovestibular.com/vestibular/vestibular-ita-2027-veja-como-se-inscrever.html']],fatec:[90],einstein:[270,'Medicina; os outros cursos, R$ 181',['Taxa, Vestibulando Web','https://www.vestibulandoweb.com.br/vestibular/vestibular-albert-einstein-2027-abre-696-vagas-veja-datas-e-provas/']],sirio:[250,'Medicina; os outros cursos, R$ 150'],santacasa:[350,'R$ 120 para quem concorre à bolsa filantrópica'],fmabc:[430],fmj:[370],puccamp:[370,'Medicina; era R$ 296 para quem se inscreveu até 08/09'],saocamilo:[380],uscs:[315],facisb:[398],pucsp:[280],mackenzie:[200,'era R$ 100 para quem se inscreveu até 03/11',['Edital do vestibular 2027','https://www.mackenzie.br/fileadmin/ARQUIVOS/Public/5-graduacao/upm-higienopolis/Vestibular_27-1/IN_RE_091_2026_Edital_Processo_Seletivo_Vestibular_2027_1__sem_-_Higien%C3%B3polis_SCA_Assinada.pdf']],fgv:[275,'R$ 135 em algumas escolas, para quem usa o Enem'],insper:[380]};
// Confiança de cada data: [faculdade, nível, nome da data ou vazio para todas]. Quem não aparece aqui foi conferido em documento da faculdade ou da banca.
// previsao = o próprio edital chama de prevista; confirmar = só achei em portal ou notícia.
window.CONFERIDO='25/12/2026';
window.CONFIANCA=[['provao','previsao',/^\dª chamada$/],['provao','confirmar',/Fatec/],['enemunicamp','confirmar'],['einstein','confirmar'],['fmabc','confirmar'],['insper','confirmar'],['unifesp','confirmar',/senção/],['ita','confirmar',/^Isenção$/],['sirio','confirmar',/^Locais de prova$/]];
window.TAXA_CONFIRMAR=['einstein','fmabc','insper','enemunicamp'];
// Só servem para quem também fez o Enem.
window.PEDE_ENEM=['sisu','enemusp','enemunicamp','unifesp'];

// Usado em "Comece aqui". Medicina: quem não tem o curso, e quem aparece aqui com foco em outros cursos também. Gratuitas: não cobram mensalidade.
window.PERFIL={semMedicina:['ita','fatec','mackenzie','fgv','insper'],outrosCursos:['enem','sisu','enemusp','enemunicamp','provao','usp','unicamp','unesp','ita','fatec','pucsp','mackenzie','fgv','insper'],gratuitas:['enem','sisu','enemusp','enemunicamp','provao','usp','unicamp','unesp','unifesp','famerp','famema','ita','fatec']};

const OBJETIVO=['Agenda do vestibular, Curso Objetivo','https://www.curso-objetivo.br/vestibular/agenda.aspx'];
window.INSTITUICOES=[
 {grupo:'Enem e Provão Paulista',id:'enem',logo:'enem',bancas:['enem'],nome:'Enem',onde:'Inep, todo o país',sobre:'A nota vale para o Sisu e o Enem USP, e entra na conta de vestibulares como o da Unifesp.',sem:{matricula:'Não tem',resultado:''},fontes:[['Edital do Enem 2026','https://abmes.org.br/arquivos/legislacoes/Edital-inep-064-2026-05-21.pdf'],['Resultado e reaplicação, Agência Gov','https://agenciagov.ebc.com.br/noticias/202611/resultados-do-enem-serao-divulgados-em-18-de-janeiro'],['Isenção prorrogada, Agência Gov','https://agenciagov.ebc.com.br/noticias/202604/enem-2026-prazo-para-pedir-isencao-da-taxa-de-inscricao-vai-ate-quinta-30'],['Inscrição prorrogada, O Povo','https://www.opovo.com.br/noticias/brasil/2026/06/06/amp/enem-prazo-de-inscricao-e-prorrogado-ate-dia-12-de-junho.html'],['Pagamento prorrogado, Band','https://www.band.com.br/educacao/enem-2026-mec-amplia-prazo-para-pagar-taxa-de-inscricao-ate-dia-22']]},
 {grupo:'Enem e Provão Paulista',id:'sisu',logo:'sisu',bancas:['enem'],nome:'Sisu',onde:'Nota do Enem, todo o país',sobre:'Seleção nacional que usa a nota do Enem. A matrícula segue o calendário de cada universidade.',sem:{isencao:'Gratuito',prova:'Usa o Enem',matricula:'Cada universidade define'},fontes:[['Calendário do Sisu 2027, O Povo','https://www.opovo.com.br/noticias/enem/2026/12/18/sisu-2027-inscricoes-ocorrerao-de-19-a-23-de-janeiro-veja.html']]},
 {grupo:'Enem e Provão Paulista',id:'enemusp',logo:'enemusp',bancas:['enem', 'fuvest'],nome:'Enem USP',onde:'Nota do Enem na USP',sobre:'Entrada na USP com a nota do Enem, organizada pela Fuvest. É separada do vestibular. Tem 44 vagas de Medicina: 23 em São Paulo, 13 em Ribeirão Preto e 8 em Bauru.',sem:{isencao:'Data não encontrada',prova:'Usa o Enem'},fontes:[["Vagas de Medicina, Quero Bolsa","https://querobolsa.com.br/revista/enem-usp-2027-vagas-para-medicina-direito-e-economia"],['Período de inscrição, Fuvest','https://www.fuvest.br/enem-usp-2027-periodo-de-inscricoes-para-o-enem-usp-2027-tera-inicio-em-08-12/'],['Chamadas e pré-matrícula, Vestibulando Web','https://www.vestibulandoweb.com.br/enem/enem-usp-2027-inscricoes-vagas-resultado/']]},
 {grupo:'Enem e Provão Paulista',id:'enemunicamp',logo:'enemunicamp',bancas:['enem', 'unicamp'],nome:'Enem-Unicamp',onde:'Nota do Enem na Unicamp',sobre:'Entrada na Unicamp com a nota do Enem. É separada do vestibular e tem 11 vagas de Medicina. As chamadas seguem o calendário do Vestibular Unicamp.',sem:{isencao:'Data não encontrada',prova:'Usa o Enem'},fontes:[['Calendário, Quero Bolsa','https://querobolsa.com.br/revista/calendario-enem-unicamp-2027'],['Cursos e vagas, Vestibulando Web','https://www.vestibulandoweb.com.br/vestibular/cursos-enem-unicamp-2027/amp/?nonamp=1']]},
 {grupo:'Enem e Provão Paulista',id:'provao',logo:'provao',bancas:['vunesp'],nome:'Provão Paulista',onde:'Só para a rede pública',sobre:'Prova para alunos do ensino médio público, aplicada pela Vunesp. Dá vagas na USP, Unesp, Unicamp, Univesp e Fatecs. Tem 47 vagas de Medicina na USP. As datas aqui são as da 3ª série. A matrícula muda conforme a universidade.',sem:{isencao:'Gratuito'},fontes:[['Página oficial, Vunesp','https://provaopaulistaseriado.vunesp.com.br/'],['Chamadas e vagas na USP, Fuvest','https://www.fuvest.br/wp-content/uploads/provao2027-resolucao.pdf'],['Cronograma do edital, Estratégia','https://portal.estrategia.com/concursos/provao-paulista-seriado-2026-edital-publicado/'],['Resultado e matrículas, SPES','https://www.spesedu.com.br/provao-paulista/resultado']]},
 {grupo:'Públicas',id:'usp',logo:'fuvest',bancas:['fuvest'],nome:'USP (Fuvest)',onde:'São Paulo, Ribeirão Preto e Bauru',sobre:'As três Medicinas da USP usam o mesmo calendário, o da Fuvest.',fontes:[['Cronograma da Fuvest 2027','https://www.fuvest.br/fuvest-2027-fuvest-divulga-cronograma-completo-do-vestibular-2027/'],['Guia de Jornada da Fuvest 2027','https://www.fuvest.br/wp-content/uploads/fuvest2027-guia-jornada.pdf'],['Resultado da isenção, Fuvest','https://www.fuvest.br/fuvest-2027-mais-de-15-mil-candidatos-obtem-isencao-ou-reducao-da-taxa-de-inscricao-do-vestibular-fuvest-2027/']]},
 {grupo:'Públicas',id:'unicamp',logo:'unicamp',bancas:['unicamp'],nome:'Unicamp',onde:'Campinas',sobre:'Vestibular organizado pela Comvest.',fontes:[['Página do vestibular, Comvest','https://www.comvest.unicamp.br/ingresso-2027/vestibular-2027/'],['2ª fase e chamadas, IstoÉ','https://istoe.com.br/unicamp-2027-aprovados-segunda-fase-vestibular'],['Isenção prorrogada, Band','https://www.band.com.br/educacao/unicamp-prorroga-isencao-do-vestibular-ate-26-de-junho'],['Inscrição prorrogada, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-unicamp-2027-inscricoes-prorrogadas/'],OBJETIVO]},
 {grupo:'Públicas',id:'unesp',logo:'unesp',bancas:['vunesp'],nome:'Unesp',onde:'Botucatu',sobre:'Vestibular organizado pela Vunesp.',fontes:[['Manual do Candidato 2027','https://www.blogdovestibular.com/wp-content/uploads/2026/08/manual-do-candidato-vestibular-unesp-2027.pdf'],['Inscrição prorrogada, Vestibulando Web','https://www.vestibulandoweb.com.br/vestibular/vestibular-unesp-2027-inscricoes-prorrogadas-26-outubro/']]},
 {grupo:'Públicas',id:'unifesp',logo:'unifesp',bancas:['vunesp'],nome:'Unifesp',onde:'São Paulo',sobre:'Vestibular misto: soma a nota do Enem com duas provas próprias, feitas pela Vunesp.',fontes:[['Edital do Vestibular Misto 2027','https://www.vestibulandoweb.com.br/wp-content/uploads/2026/10/edital-vestibular-misto-unifesp-2027.pdf'],['Isenção e calendário, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-misto-unifesp-2027-edital/']]},
 {grupo:'Públicas',id:'famerp',logo:'famerp',bancas:['vunesp'],nome:'Famerp',onde:'São José do Rio Preto',sobre:'Vestibular organizado pela Vunesp.',fontes:[['Edital 2027','https://www.vestibulandoweb.com.br/wp-content/uploads/2026/08/edital-vestibular-2027-famerp.pdf'],['Página do vestibular, Famerp','https://www.famerp.br/index.php/vestibular/']]},
 {grupo:'Públicas',id:'famema',logo:'famema',bancas:['vunesp'],nome:'Famema',onde:'Marília',sobre:'Prova única, organizada pela Vunesp.',fontes:[['Edital 2027','https://www.blogdovestibular.com/wp-content/uploads/2026/09/edital-vestibular-medicina-2027-famema.pdf'],['Inscrição e descontos, Blog do Vestibular','https://www.blogdovestibular.com/vestibular/inscricao-vestibular-famema-2027.html']]},
 {grupo:'Públicas',id:'ita',logo:'ita',bancas:[],nome:'ITA',onde:'São José dos Campos',sobre:'Engenharia. O próprio ITA organiza o vestibular, em três fases. Quem não quer seguir a carreira militar também pode concorrer.',sem:{},fontes:[['Página do vestibular, ITA','https://www.vestibular.ita.br/principal.htm'],['Isenção e inscrição, Estratégia','https://portal.estrategia.com/militares/escolas/forca-aerea/ita/vestibular-ita-2027-edital-publicado-com-200-vagas/'],['Etapas até a matrícula, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-ita-2027-aprovados-2-fase/']]},
 {grupo:'Públicas',id:'fatec',logo:'fatec',bancas:[],nome:'Fatec',onde:'Todo o estado, sem Medicina',sobre:'Cursos superiores de tecnologia, públicos e gratuitos, em unidades por todo o estado. A Fatec não tem Medicina. Este é o vestibular do 1º semestre, organizado pela Fundação FAT; há outro para o 2º semestre.',fontes:[['Calendário oficial, Vestibular Fatec','https://vestibular.fatec.sp.gov.br/calendario/']]},
 {grupo:'Particulares e municipais',id:'einstein',logo:'einstein',bancas:['vunesp'],nome:'Einstein',onde:'São Paulo',sobre:'Duas fases: prova e minientrevistas (MME). Organizado pela Vunesp.',sem:{isencao:'Não oferece'},fontes:[['Calendário 2027, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-unificado-albert-einstein-2027-confira-o-manual-do-candidato/'],['Convocação para as MME, VestibularMed','https://vestibularmed.com/blog/gabarito-einstein-2027'],OBJETIVO]},
 {grupo:'Particulares e municipais',id:'sirio',logo:'sirio',bancas:[],nome:'Sírio-Libanês',onde:'São Paulo',sobre:'Duas fases: prova e minientrevistas (MME), organizadas pela própria faculdade. Não encontrei as datas da 2ª chamada em diante.',sem:{isencao:'Não oferece'},fontes:[['Página da graduação, Sírio-Libanês','https://www.faculdadesiriolibanes.org.br/fsl/graduacao'],['Edital comentado, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-sirio-libanes-2027-confira-o-edital-do-processo-seletivo/']]},
 {grupo:'Particulares e municipais',id:'santacasa',logo:'santacasa',bancas:['vunesp'],nome:'Santa Casa',onde:'São Paulo',sobre:'Vestibular da FCMSCSP, em dois dias, organizado pela Vunesp.',sem:{isencao:'Não oferece'},fontes:[['Edital de Medicina 2027, FCMSCSP','https://fcmsantacasasp.edu.br/vemprasanta/wp-content/uploads/2026/07/EditalMED2027_n11_final.pdf']]},
 {grupo:'Particulares e municipais',id:'fmabc',logo:'fmabc',bancas:['vunesp'],nome:'FMABC',onde:'Santo André',sobre:'Prova única, organizada pela Vunesp.',sem:{isencao:'Não oferece'},fontes:[['Datas do edital, Vestibulando Web','https://www.vestibulandoweb.com.br/vestibular/edital-vestibular-2027-medicina-fmabc/'],['Inscrição prorrogada, Diário do Grande ABC','https://www.dgabc.com.br/Noticia/4351425/fmabc-prorroga-inscricoes-para-medicina-ate-segunda-12'],OBJETIVO]},
 {grupo:'Particulares e municipais',id:'fmj',logo:'fmj',bancas:['vunesp'],nome:'FMJ',onde:'Jundiaí',sobre:'Prova única, organizada pela Vunesp.',sem:{isencao:'Não consta no edital'},fontes:[['Edital de Medicina 2027','https://www.vestibulandoweb.com.br/wp-content/uploads/2026/06/edital-vestibular-de-medicina-FMJ-2027.pdf']]},
 {grupo:'Particulares e municipais',id:'puccamp',logo:'puccamp',bancas:[],nome:'PUC-Campinas',onde:'Campinas',sobre:'Vestibular da própria universidade. As datas são as de Medicina.',sem:{isencao:'Data não encontrada'},fontes:[['Edital do 1º semestre de 2027','https://vestibular.puc-campinas.edu.br/wp-content/uploads/2026/08/13-08-Versao-Final-Edital-No-005-2026-Normas-do-Processo-Seletivo-Vestibular-1o-semestre-de-2027_revisado.pdf']]},
 {grupo:'Particulares e municipais',id:'saocamilo',logo:'saocamilo',bancas:['vunesp'],nome:'São Camilo',onde:'São Paulo',sobre:'Vestibular de Medicina, prova única organizada pela Vunesp. Depois da 2ª chamada não há datas fixas.',sem:{isencao:'Não oferece'},fontes:[['Edital de Medicina 2027','https://saocamilo-sp.br/wp-content/uploads/2026/08/edital-058-2026-processo-seletivo-medicina-2027-1.doc-Clicksign.pdf']]},
 {grupo:'Particulares e municipais',id:'uscs',logo:'uscs',bancas:['vunesp'],nome:'USCS',onde:'São Caetano do Sul',sobre:'Vestibular de Medicina, prova única organizada pela Vunesp. Depois da 3ª chamada, a convocação é por e-mail.',sem:{isencao:'Não consta no edital'},fontes:[['Edital de Medicina 2027','https://www.blogdovestibular.com/wp-content/uploads/2026/09/edital-vestibular-medicina-2027-uscs.pdf']]},
 {grupo:'Particulares e municipais',id:'facisb',logo:'facisb',bancas:['vunesp'],nome:'FACISB',onde:'Barretos',sobre:'Vestibular de Medicina, prova única organizada pela Vunesp.',sem:{isencao:'Não oferece'},fontes:[['Edital comentado, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-facisb-2027-edital/'],['Resultado e chamadas, Estratégia','https://vestibulares.estrategia.com/portal/noticias/vestibular-facisb-2027-resultado-esta-disponivel/']]},
 {grupo:'Particulares e municipais',id:'pucsp',logo:'pucsp',bancas:[],nome:'PUC-SP',onde:'São Paulo; Medicina em Sorocaba',sobre:'Vestibular de Verão, organizado pelo Nucvest. Tem 100 vagas de Medicina, em Sorocaba.',sem:{isencao:'Data não encontrada'},fontes:[['Manual do Candidato, Verão 2027','https://nucvest.com.br/downloads/pucsp/vestibular/2027/verao/Manual-Candidato-Vestibular-Verao-2027.pdf'],['Agenda do vestibular, Curso Objetivo','https://www.curso-objetivo.br/vestibular/agenda.aspx']]},
 {grupo:'Particulares e municipais',id:'mackenzie',logo:'mackenzie',bancas:[],nome:'Mackenzie',onde:'São Paulo, campus Higienópolis',sobre:'Vestibular da própria universidade. O Vestibular 2.0 é uma segunda oportunidade para entrar no mesmo semestre.',sem:{isencao:'Data não encontrada'},fontes:[['Calendário oficial, Mackenzie','https://www.mackenzie.br/processos-seletivos/vestibular-graduacao/sao-paulo-higienopolis/pg']]},
 {grupo:'Particulares e municipais',id:'fgv',logo:'fgv',bancas:[],nome:'FGV',onde:'São Paulo',sobre:'Vestibular da própria FGV para Administração (Adm.), Direito, Economia e Relações Internacionais (RI). Resultado e matrícula mudam conforme o curso. Também dá para entrar com a nota do Enem.',sem:{},fontes:[['Vestibular FGV','https://vestibular.fgv.br/cursos/sao-paulo/administracao'],['Edital geral 2027','https://vestibular.fgv.br/sites/default/files/2026-07/materiais/edital-unificado_01-2027_4.pdf'],['Datas de Administração','https://vestibular.fgv.br/sites/default/files/2026-08/materiais/eaesp_editaldebolsas_2027-1.pdf'],['Datas de Direito','https://vestibular.fgv.br/sites/default/files/2026-08/materiais/direitosp_editaldebolsas_2027-1.pdf'],['Datas de Economia','https://vestibular.fgv.br/sites/default/files/2026-08/materiais/eesp_editaldebolsas_2027-1.pdf'],['Datas de RI','https://vestibular.fgv.br/sites/default/files/2026-08/materiais/ri_editaldebolsas_2027-1.pdf']]},
 {grupo:'Particulares e municipais',id:'insper',logo:'insper',bancas:['vunesp'],nome:'Insper',onde:'São Paulo',sobre:'Administração, Computação, Direito, Economia e Engenharias. Prova da Vunesp. Também aceita Enem, SAT, IB e olimpíadas. Não encontrei as datas de matrícula.',sem:{matricula:'Data não encontrada'},fontes:[['Página do vestibular, Insper','https://www.insper.edu.br/pt/cursos/vestibular'],['Edital comentado, Estratégia','https://vestibulares.estrategia.com/portal/noticias/insper-2027-confira-edital-completo-do-vestibular/']]}
];

window.DATAS=[
 ['enem','isencao','2026-04-13','2026-04-30','Isenção','Prazo prorrogado; o original era 24/04'],
 ['enem','isencao','2026-05-13','','Resultado da isenção','Recurso até 19/05'],
 ['enem','inscricao','2026-05-25','2026-06-12','Inscrição','Prazo prorrogado. Pagamento até 22/06'],
 ['enem','prova','2026-11-08','','1º dia de prova','Linguagens, Humanas e Redação'],
 ['enem','prova','2026-11-15','','2º dia de prova','Natureza e Matemática'],
 ['enem','lista','2026-11-18','','Gabarito oficial'],
 ['enem','lista','2026-12-15','2026-12-16','Reaplicação','Só para quem teve o pedido aceito'],
 ['enem','resultado','2027-01-18','','Resultado do Enem'],
 ['sisu','inscricao','2027-01-19','2027-01-23','Inscrição'],
 ['sisu','resultado','2027-01-29','','1ª chamada','Chamada regular'],
 ['sisu','lista','2027-01-29','2027-02-02','Interesse na lista de espera'],
 ['enemusp','inscricao','2026-12-08','2027-01-08','Inscrição','No site da Fuvest. Taxa de R$ 50, até 11/01'],
 ['enemusp','resultado','2027-01-26','','1ª chamada'],
 ['enemusp','matricula','2027-01-28','2027-02-02','Pré-matrícula','Das 8h de 28/01 às 12h de 02/02'],

 ['usp','isencao','2026-05-11','2026-07-10','Isenção'],
 ['usp','isencao','2026-08-03','','Resultado da isenção','Recurso até 07/08; resultado final em 17/08'],
 ['usp','inscricao','2026-08-17','2026-10-09','Inscrição'],
 ['usp','lista','2026-10-21','','Locais da 1ª fase'],
 ['usp','prova','2026-11-01','','1ª fase'],
 ['usp','lista','2026-11-23','','Convocados e locais da 2ª fase'],
 ['usp','prova','2026-12-06','','2ª fase, dia 1','Português e Redação'],
 ['usp','prova','2026-12-07','','2ª fase, dia 2','Disciplinas específicas'],
 ['usp','resultado','2027-01-26','','1ª chamada'],
 ['usp','matricula','2027-01-28','2027-02-02','Pré-matrícula','Das 8h de 28/01 às 12h de 02/02'],

 ['unicamp','isencao','2026-05-11','2026-06-26','Isenção','Prazo prorrogado duas vezes'],
 ['unicamp','isencao','2026-07-30','','Resultado da isenção'],
 ['unicamp','inscricao','2026-08-03','2026-09-08','Inscrição','Prazo prorrogado; o original era 31/08'],
 ['unicamp','lista','2026-10-05','','Locais da 1ª fase'],
 ['unicamp','prova','2026-10-18','','1ª fase'],
 ['unicamp','lista','2026-11-12','','Convocados para a 2ª fase'],
 ['unicamp','lista','2026-11-23','','Locais da 2ª fase'],
 ['unicamp','prova','2026-11-29','','2ª fase, dia 1'],
 ['unicamp','prova','2026-11-30','','2ª fase, dia 2'],
 ['unicamp','resultado','2027-01-25','','1ª chamada'],
 ['unicamp','matricula','2027-01-26','2027-01-27','Matrícula','Virtual, até as 17h de 27/01'],

 ['unesp','isencao','2026-08-24','2026-08-30','Isenção','Vale também para o pedido de redução'],
 ['unesp','isencao','2026-09-21','','Resultado da isenção','Recurso até 22/09'],
 ['unesp','inscricao','2026-09-04','2026-10-26','Inscrição','Prazo prorrogado; o original era 20/10'],
 ['unesp','lista','2026-11-12','','Locais da 1ª fase'],
 ['unesp','prova','2026-11-22','','1ª fase'],
 ['unesp','lista','2026-12-07','','Resultado da 1ª fase e locais da 2ª'],
 ['unesp','prova','2026-12-13','','2ª fase, dia 1','Humanas, Natureza e Matemática'],
 ['unesp','prova','2026-12-14','','2ª fase, dia 2','Linguagens e Redação'],
 ['unesp','resultado','2027-01-27','','1ª chamada','Junto com a classificação geral, a partir das 10h'],
 ['unesp','matricula','2027-01-28','2027-02-01','Matrícula','Virtual'],

 ['unifesp','isencao','2026-08-10','2026-09-11','Isenção'],
 ['unifesp','isencao','2026-09-25','','Resultado da isenção'],
 ['unifesp','inscricao','2026-10-16','2026-11-13','Inscrição','Pagamento até 16/11'],
 ['unifesp','lista','2026-12-07','','Locais de prova'],
 ['unifesp','prova','2026-12-17','','Prova, dia 1','Português, Inglês e Redação'],
 ['unifesp','prova','2026-12-18','','Prova, dia 2','Conhecimentos específicos'],
 ['unifesp','resultado','2027-02-02','','1ª chamada','Às 16h'],
 ['unifesp','matricula','2027-02-02','2027-02-04','Pré-matrícula','Até as 10h de 04/02'],

 ['famerp','isencao','2026-08-31','2026-09-10','Redução da taxa','Desconto de 50%'],
 ['famerp','isencao','2026-10-13','','Resultado da redução'],
 ['famerp','inscricao','2026-08-31','2026-11-05','Inscrição','Pagamento até 06/11'],
 ['famerp','lista','2026-12-01','','Locais de prova'],
 ['famerp','prova','2026-12-10','','Prova, dia 1','Conhecimentos Gerais'],
 ['famerp','prova','2026-12-11','','Prova, dia 2','Conhecimentos Específicos e Redação'],
 ['famerp','resultado','2027-01-29','','1ª chamada','A partir das 10h'],
 ['famerp','matricula','2027-02-01','2027-02-02','Matrícula','Pré-matrícula on-line em 01/02 e documentos originais em 02/02'],

 ['famema','isencao','2026-09-29','2026-09-30','Redução da taxa','Desconto de 50%'],
 ['famema','isencao','2026-10-13','','Resultado da redução'],
 ['famema','inscricao','2026-09-29','2026-10-23','Inscrição'],
 ['famema','lista','2026-11-12','','Locais de prova'],
 ['famema','prova','2026-11-20','','Prova única','Das 12h às 17h'],
 ['famema','resultado','2027-01-22','','1ª chamada','A partir das 10h'],
 ['famema','matricula','2027-02-04','2027-02-11','Matrícula','Medicina: só nos dias 04, 05 e 11/02'],

 ['einstein','inscricao','2026-07-17','2026-09-20','Inscrição','Pagamento até 21/09'],
 ['einstein','lista','2026-10-02','','Locais de prova'],
 ['einstein','prova','2026-10-11','','1ª fase'],
 ['einstein','lista','2026-11-30','','Convocados para as MME'],
 ['einstein','prova','2026-12-03','','2ª fase (MME)','Múltiplas minientrevistas'],
 ['einstein','resultado','2026-12-16','','1ª chamada'],
 ['einstein','matricula','2026-12-16','2026-12-18','Matrícula'],

 ['sirio','inscricao','2026-07-07','2026-09-22','Inscrição'],
 ['sirio','lista','2026-10-06','','Locais de prova'],
 ['sirio','prova','2026-10-12','','1ª fase'],
 ['sirio','lista','2026-11-03','','Aprovados na 1ª fase','Confirmação das MME de 09 a 12/11'],
 ['sirio','prova','2026-12-08','','2ª fase (MME)','Múltiplas minientrevistas'],
 ['sirio','resultado','2026-12-18','','1ª chamada','Resultado final'],
 ['sirio','matricula','2027-01-06','2027-01-08','Matrícula'],

 ['santacasa','inscricao','2026-07-21','2026-08-31','Inscrição','Pagamento até 01/09'],
 ['santacasa','lista','2026-09-18','','Locais de prova'],
 ['santacasa','prova','2026-09-26','','Prova, dia 1','Conhecimentos Gerais'],
 ['santacasa','prova','2026-09-27','','Prova, dia 2','Conhecimentos Específicos e Redação'],
 ['santacasa','resultado','2026-10-28','','1ª chamada','A partir das 15h'],
 ['santacasa','matricula','2026-11-04','2026-11-05','Matrícula'],

 ['fmabc','inscricao','2026-08-17','2026-10-12','Inscrição','Prazo prorrogado; o original era 07/10'],
 ['fmabc','lista','2026-10-23','','Locais de prova'],
 ['fmabc','prova','2026-11-02','','Prova única','Início às 14h'],
 ['fmabc','resultado','2026-12-01','','1ª chamada','A partir das 10h'],
 ['fmabc','matricula','2027-01-05','2027-01-07','Matrícula','Das 9h às 15h'],

 ['fmj','inscricao','2026-06-29','2026-08-25','Inscrição','Pagamento até 26/08'],
 ['fmj','lista','2026-09-11','','Locais de prova'],
 ['fmj','prova','2026-09-20','','Prova única','Das 14h às 19h'],
 ['fmj','resultado','2026-10-23','','1ª chamada'],
 ['fmj','matricula','2027-01-07','2027-01-08','Matrícula','On-line'],

 ['fatec','isencao','2026-08-24','2026-09-11','Isenção ou redução'],
 ['fatec','isencao','2026-09-28','','Resultado da isenção','Recurso em 29 e 30/09; resultado final em 09/10'],
 ['fatec','inscricao','2026-09-14','2026-11-16','Inscrição','Taxa de R$ 90, com pagamento até 17/11'],
 ['fatec','lista','2026-12-09','','Locais de prova','A partir das 15h'],
 ['fatec','prova','2026-12-13','','Prova única','Às 13h, com 5 horas de duração'],
 ['fatec','lista','2026-12-16','','Gabarito oficial','A partir das 15h'],
 ['fatec','resultado','2027-01-18','','1ª chamada','A partir das 15h'],
 ['fatec','matricula','2027-01-19','2027-01-21','Matrícula','On-line'],

 ['provao','inscricao','2026-08-05','2026-08-19','Inscrição','Só para quem não é da rede estadual paulista, que entra automaticamente'],
 ['provao','lista','2026-10-05','2026-11-27','Escolha dos cursos','Até quatro opções'],
 ['provao','prova','2026-11-04','','Prova, dia 1','3ª série'],
 ['provao','prova','2026-11-05','','Prova, dia 2','3ª série'],
 ['provao','lista','2026-12-07','','Gabarito'],
 ['provao','resultado','2027-01-07','','Desempenho da 3ª série','Recurso em 07 e 08/01'],
 ['provao','resultado','2027-01-18','','1ª chamada','Data prevista'],
 ['provao','matricula','2027-01-19','2027-01-21','Matrícula na Fatec','On-line'],
 ['provao','matricula','2027-01-20','2027-01-21','Pré-matrícula na USP','Das 8h de 20/01 às 12h de 21/01'],

 ['enemunicamp','inscricao','2026-10-01','2026-10-20','Inscrição','Taxa de R$ 50, com pagamento até 21/10'],
 ['enemunicamp','resultado','2027-01-25','','1ª chamada'],
 ['enemunicamp','matricula','2027-01-26','2027-01-27','Matrícula','Um portal fala em 25/01, até as 15h. Entre no site da Comvest já no dia 25'],

 ['ita','isencao','2026-04-14','2026-05-20','Isenção'],
 ['ita','isencao','2026-05-22','','Resultado da isenção','A partir deste dia'],
 ['ita','inscricao','2026-06-02','2026-07-12','Inscrição','Pagamento até 14/07'],
 ['ita','prova','2026-09-27','','1ª fase'],
 ['ita','lista','2026-10-14','','Convocados para a 2ª fase'],
 ['ita','prova','2026-10-20','2026-10-23','2ª fase','Um dia para cada matéria: Matemática, Química, Física e Português'],
 ['ita','lista','2026-12-08','','Classificados para a 3ª fase'],
 ['ita','prova','2027-01-10','2027-01-15','3ª fase','Concentração em 10/01 e inspeção de saúde de 11 a 15/01'],
 ['ita','resultado','2027-01-28','','Habilitados à matrícula'],
 ['ita','matricula','2027-02-19','','Matrícula'],

 ['puccamp','inscricao','2026-08-13','2026-10-05','Inscrição','Medicina'],
 ['puccamp','prova','2026-10-23','','Prova única','Medicina, das 13h às 18h'],
 ['puccamp','resultado','2026-11-16','','1ª chamada'],
 ['puccamp','matricula','2026-11-16','2026-11-30','Matrícula'],

 ['saocamilo','inscricao','2026-08-17','2026-11-05','Inscrição','Pagamento até 06/11'],
 ['saocamilo','lista','2026-11-19','','Locais de prova'],
 ['saocamilo','prova','2026-11-28','','Prova única','Das 14h às 19h'],
 ['saocamilo','resultado','2027-01-04','','1ª chamada','A partir das 16h'],
 ['saocamilo','lista','2027-01-05','2027-01-07','Interesse nas vagas que sobrarem','No site da Vunesp, das 10h de 05/01 às 18h de 07/01'],
 ['saocamilo','matricula','2027-01-05','2027-01-07','Matrícula','On-line; documentos até 08/01'],

 ['uscs','inscricao','2026-09-09','2026-10-22','Inscrição'],
 ['uscs','lista','2026-11-06','','Locais de prova'],
 ['uscs','prova','2026-11-14','','Prova única','Das 14h às 19h'],
 ['uscs','resultado','2026-12-09','','1ª chamada','A partir das 15h'],
 ['uscs','matricula','2026-12-09','2026-12-11','Matrícula','Das 16h de 09/12 às 17h de 11/12'],

 ['facisb','inscricao','2026-08-26','2026-11-03','Inscrição','Pagamento até 04/11'],
 ['facisb','lista','2026-11-19','','Locais de prova'],
 ['facisb','prova','2026-11-28','','Prova única'],
 ['facisb','lista','2026-11-30','','Gabarito'],
 ['facisb','resultado','2026-12-18','','1ª chamada'],
 ['facisb','matricula','2026-12-21','2026-12-23','Matrícula','Presencial, das 9h às 17h'],

 ['pucsp','inscricao','2026-08-06','2026-10-02','Inscrição'],
 ['pucsp','lista','2026-10-14','','Locais de prova'],
 ['pucsp','prova','2026-10-17','','Prova única','Das 14h15 às 18h15'],
 ['pucsp','resultado','2026-11-10','','1ª chamada','Após as 17h'],
 ['pucsp','matricula','2026-11-10','2026-11-23','Matrícula'],

 ['mackenzie','inscricao','2026-09-08','2026-11-11','Inscrição','Metade do preço até 03/11'],
 ['mackenzie','lista','2026-11-23','','Locais de prova','Após as 16h'],
 ['mackenzie','prova','2026-11-25','','Prova, grupo 1','Às 13h. Direito, Arquitetura, Design e Humanas'],
 ['mackenzie','prova','2026-11-26','','Prova, grupo 2','Às 13h. Engenharias, Saúde, Computação e Negócios'],
 ['mackenzie','resultado','2026-12-09','','1ª chamada','Após as 16h'],
 ['mackenzie','matricula','2026-12-09','2026-12-15','Matrícula'],
 ['mackenzie','inscricao','2026-12-08','2027-01-13','Inscrição no Vestibular 2.0','Com prova presencial ou nota do Enem de 2023 a 2025'],
 ['mackenzie','lista','2027-01-19','','Locais de prova do 2.0','Após as 16h'],
 ['mackenzie','prova','2027-01-21','','Prova do 2.0','Às 13h'],
 ['mackenzie','resultado','2027-02-02','','Resultado do 2.0','Após as 16h'],
 ['mackenzie','matricula','2027-02-02','2027-02-12','Matrícula do 2.0'],

 ['fgv','isencao','2026-07-27','2026-09-09','Isenção','Envio dos documentos até 09/09'],
 ['fgv','inscricao','2026-07-27','2026-09-16','Inscrição no vestibular'],
 ['fgv','inscricao','2026-07-27','2027-01-08','Inscrição pelo Enem'],
 ['fgv','prova','2026-10-18','','Prova','Todos os cursos'],
 ['fgv','prova','2026-10-19','','Prova, dia 2','Só Direito e Economia'],
 ['fgv','lista','2026-10-21','','Gabarito'],
 ['fgv','resultado','2026-11-13','','Resultado de RI'],
 ['fgv','lista','2026-11-16','','Aprovados para a fase oral de Direito'],
 ['fgv','prova','2026-11-18','2026-12-01','Fase oral de Direito'],
 ['fgv','resultado','2026-12-07','','Resultado de Direito e Economia'],
 ['fgv','resultado','2026-12-16','','Resultado de Adm.'],
 ['fgv','matricula','2026-12-15','2026-12-21','Matrícula de RI','On-line'],
 ['fgv','matricula','2026-12-21','2027-01-27','Matrícula de Economia','On-line'],
 ['fgv','matricula','2027-01-05','2027-01-15','Matrícula de Direito','On-line'],
 ['fgv','matricula','2027-01-06','2027-01-13','Matrícula de Adm.','On-line'],

 ['insper','isencao','2026-06-16','2026-09-17','Isenção','Só para quem pode receber bolsa integral'],
 ['insper','inscricao','2026-06-16','2026-09-17','Inscrição'],
 ['insper','lista','2026-10-01','','Locais de prova'],
 ['insper','prova','2026-10-11','','Prova única'],
 ['insper','resultado','2026-11-17','2026-11-20','1ª chamada','Vestibular e bolsas'],
 ['insper','resultado','2027-01-21','2027-01-29','Resultado pelo Enem, SAT e IB']
];

// 2ª chamada em diante: [número, divulgação, início da matrícula, fim da matrícula]
const chamadas=(f,mat,lista)=>lista.forEach(([n,d,de,ate,nota])=>{
 DATAS.push([f,'resultado',d,'',n+'ª chamada',nota||'',1]);
 if(de)DATAS.push([f,'matricula',de,ate||'',mat+' da '+n+'ª chamada','',1]);
});
const uspChamadas=[[2,'2027-02-05','2027-02-12','2027-02-16'],[3,'2027-02-18','2027-02-22','2027-02-23']];
for(const f of ['usp','enemusp']){
 chamadas(f,'Pré-matrícula',uspChamadas);
 DATAS.push([f,'matricula','2027-02-26','2027-03-03','Efetivação da matrícula','Para as chamadas regulares',1],
  [f,'lista','2027-03-01','2027-03-02','Interesse na lista de espera','',1],
  [f,'resultado','2027-03-08','','1ª chamada da lista de espera','',1],[f,'matricula','2027-03-10','2027-03-11','Pré-matrícula da lista de espera (1ª)','',1],
  [f,'resultado','2027-03-15','','2ª chamada da lista de espera','',1],[f,'matricula','2027-03-17','2027-03-18','Pré-matrícula da lista de espera (2ª)','',1],
  [f,'resultado','2027-03-22','','3ª chamada da lista de espera','',1],[f,'matricula','2027-03-24','2027-03-25','Pré-matrícula da lista de espera (3ª)','',1],
  [f,'matricula','2027-03-30','2027-04-01','Efetivação da matrícula, lista de espera','',1]);
}
chamadas('fatec','Matrícula',[[2,'2027-01-26','2027-01-27','2027-01-29'],[3,'2027-02-03','2027-02-04','2027-02-05']]);
// O Enem-Unicamp segue as mesmas datas, mas só até a 5ª chamada.
const unicampChamadas=[[2,'2027-02-01','2027-02-02','2027-02-03'],[3,'2027-02-11','2027-02-12'],[4,'2027-02-22','2027-02-23'],[5,'2027-03-01','2027-03-02'],[6,'2027-03-08','2027-03-09'],[7,'2027-03-17','2027-03-18']];
chamadas('unicamp','Matrícula',unicampChamadas);
chamadas('enemunicamp','Matrícula',unicampChamadas.slice(0,4));
chamadas('provao','Pré-matrícula na USP',[[2,'2027-01-26','2027-01-28','2027-01-29'],[3,'2027-02-02','2027-02-04','2027-02-05']]);
DATAS.push(['provao','matricula','2027-01-27','2027-01-29','Matrícula na Fatec da 2ª chamada','',1],['provao','matricula','2027-02-03','2027-02-05','Matrícula na Fatec da 3ª chamada','',1],
 ['provao','lista','2027-02-10','2027-02-14','Interesse na lista de espera','No site da Vunesp',1],
 ['puccamp','matricula','2026-12-02','','Matrícula da lista de espera','',1],
 ['mackenzie','matricula','2026-12-18','2027-01-11','Matrícula da 2ª chamada','',1]);
[['2027-03-08','2027-03-10','2027-03-11'],['2027-03-15','2027-03-17','2027-03-18'],['2027-03-22','2027-03-24','2027-03-25']].forEach(([d,a,b],i)=>DATAS.push(['provao','resultado',d,'',(i+1)+'ª chamada da lista de espera na USP','',1],['provao','matricula',a,b,'Pré-matrícula na USP, lista de espera ('+(i+1)+'ª)','',1]));
chamadas('saocamilo','Matrícula',[[2,'2027-01-11','2027-01-12','2027-01-13']]);
chamadas('uscs','Matrícula',[[2,'2026-12-16','2026-12-16','2026-12-18'],[3,'2027-01-06','2027-01-06','2027-01-08']]);
chamadas('facisb','Matrícula',[[2,'2027-01-05','2027-01-06','2027-01-08']]);
chamadas('pucsp','Matrícula',[[2,'2026-12-09','2026-12-09','2026-12-22'],[3,'2027-01-13','2027-01-13','2027-01-26'],[4,'2027-02-03','2027-02-03','2027-02-12'],[5,'2027-02-18','2027-02-18','2027-02-23']]);
chamadas('mackenzie','Matrícula',[[3,'2027-01-15','2027-01-15','2027-02-03']]);
// FGV: [curso, chamada, divulgação, início e fim da matrícula]
[['RI',2,'2027-01-05','2027-01-12','2027-01-15'],['RI',3,'2027-01-21','2027-01-26','2027-01-29'],['Adm.',2,'2027-01-18','2027-01-21','2027-01-26'],['Adm.',3,'2027-01-28','2027-02-02','2027-02-04'],
 ['Direito',2,'2027-01-27','2027-01-29','2027-02-01'],['Direito',3,'2027-02-03','2027-02-11','2027-02-15'],['Economia',2,'2027-02-01','2027-02-04','2027-02-05']]
 .forEach(([c,n,d,a,b])=>DATAS.push(['fgv','resultado',d,'',n+'ª chamada de '+c,'',1],['fgv','matricula',a,b,'Matrícula de '+c+', '+n+'ª chamada','',1]));
chamadas('unesp','Matrícula',[[2,'2027-02-03','2027-02-03','2027-02-04'],[3,'2027-02-11','2027-02-11','2027-02-12'],[4,'2027-02-16','2027-02-16','2027-02-17'],[5,'2027-02-19','2027-02-19','2027-02-22']]);
DATAS.push(['unesp','lista','2027-02-24','2027-02-28','Interesse nas vagas restantes','Lista em 02/03; convocações a partir de 04/03',1]);
chamadas('unifesp','Pré-matrícula',[[2,'2027-02-10','2027-02-10','2027-02-12'],[3,'2027-02-16','2027-02-16','2027-02-18'],[4,'2027-02-22','2027-02-22','2027-02-24'],[5,'2027-03-03','2027-03-03','2027-03-05'],[6,'2027-03-10','2027-03-10','2027-03-12'],[7,'2027-03-19','2027-03-22','2027-03-24']]);
DATAS.push(['unifesp','lista','2027-02-24','2027-03-01','Interesse na lista de espera','',1]);
chamadas('famerp','Matrícula',[[2,'2027-02-05','2027-02-10','2027-02-11'],[3,'2027-02-16','2027-02-17','2027-02-18'],[4,'2027-02-23','2027-02-24','2027-02-25'],[5,'2027-03-03','2027-03-04','2027-03-05'],[6,'2027-03-10','2027-03-11','2027-03-12'],[7,'2027-03-17','2027-03-18','2027-03-22']]);
DATAS.push(['famerp','lista','2027-02-24','2027-03-01','Interesse nas vagas restantes','',1]);
chamadas('famema','Matrícula',[[2,'2027-02-15','2027-02-16','2027-02-18'],[3,'2027-02-22','2027-02-23','2027-02-25'],[4,'2027-03-01','2027-03-02','2027-03-03'],[5,'2027-03-05','2027-03-08'],[6,'2027-03-10','2027-03-11'],[7,'2027-03-18','2027-03-19'],[8,'2027-03-23','2027-03-24'],[9,'2027-03-29','2027-03-30'],[10,'2027-04-01','2027-04-02'],[11,'2027-04-06','2027-04-07'],[12,'2027-04-09','2027-04-12'],[13,'2027-04-14','2027-04-15'],[14,'2027-04-19','2027-04-20'],[15,'2027-04-23','2027-04-26'],[16,'2027-04-28','2027-04-29']]);
DATAS.push(['famema','lista','2027-02-22','2027-02-25','Confirmação de interesse','',1],['famema','lista','2027-03-10','2027-03-16','2ª confirmação de interesse','',1]);
chamadas('einstein','Matrícula',[[2,'2027-01-04','2027-01-04','2027-01-05'],[3,'2027-01-11','2027-01-11','2027-01-12'],[4,'2027-01-18','2027-01-18','2027-01-19'],[5,'2027-01-26','2027-01-26','2027-01-27']]);
chamadas('santacasa','Matrícula',[[2,'2026-11-06','2026-11-11','2026-11-12'],[3,'2026-11-13','2026-11-18','2026-11-19'],[4,'2026-11-25','2026-12-02','2026-12-03'],[5,'2026-12-04','2026-12-09','2026-12-10'],[6,'2027-01-26','2027-01-28'],[7,'2027-02-02','2027-02-04'],[8,'2027-02-12','2027-02-16'],[9,'2027-02-18','2027-02-23'],[10,'2027-02-24','2027-02-26','','Declaração de interesse presencial em 25/02']]);
chamadas('fmabc','Matrícula',[[2,'2027-01-08','2027-01-11'],[3,'2027-01-13','2027-01-14'],[4,'2027-01-18','2027-01-19'],[5,'2027-01-21','2027-01-22'],[6,'2027-01-25','2027-01-26'],[7,'2027-01-28','2027-01-29'],[8,'2027-02-02','2027-02-03'],[9,'2027-02-12','2027-02-15'],[10,'2027-02-17','2027-02-18'],[11,'2027-02-22','2027-02-23'],[12,'2027-02-25','2027-02-26'],[13,'2027-03-08','2027-03-09'],[14,'2027-03-11','2027-03-12'],[15,'2027-03-22','2027-03-23'],[16,'2027-03-25','2027-03-29'],[17,'2027-03-31','2027-04-01'],[18,'2027-04-05','2027-04-06'],[19,'2027-04-13','2027-04-14'],[20,'2027-04-16','2027-04-19'],[21,'2027-04-22','2027-04-23'],[22,'2027-04-27','2027-04-28']]);
chamadas('fmj','Matrícula',[[2,'2027-01-11','2027-01-12','2027-01-13','O edital escreve 11/01/2026; pelo contexto, é 2027'],[3,'2027-01-14','2027-01-15','2027-01-18']]);
DATAS.push(['sirio','matricula','2027-01-12','2027-01-14','Matrícula da 2ª chamada','',1],
 ['unicamp','lista','2027-02-16','2027-02-17','Declarar interesse nas próximas chamadas','Das 9h de 16/02 às 17h de 17/02',1],['unicamp','lista','2027-03-09','','Interesse na lista de espera','',1],
 ['provao','matricula','2027-02-26','2027-03-03','Efetivação da matrícula na USP','Para as chamadas regulares',1],['provao','matricula','2027-03-30','2027-04-01','Efetivação da matrícula na USP, lista de espera','',1],
 ['mackenzie','lista','2027-01-15','2027-01-25','Troca de curso, turno ou campus','Para as vagas que sobrarem',1]);
// Documentos oficiais achados na conferência.
Object.entries({enemunicamp:['Edital oficial do Enem-Unicamp 2027 (confira aqui), Comvest','https://www.comvest.unicamp.br/wp-content/uploads/2026/09/Edital-Enem-Unicamp-2027.pdf'],sirio:['Edital de Medicina, Sírio-Libanês','https://www.faculdadesiriolibanes.org.br/fsl/sfsites/c/cms/delivery/media/MCNAOG3R7OKBBHXHEVEQDOLA4HWU'],ita:['Edital 2027, ITA','https://www.vestibular.ita.br/instrucoes/edital_2027.pdf'],facisb:['Edital, FACISB','https://facisb.edu.br/documentos/17870521776a844091b0d8b.pdf'],provao:['Edital do Provão Paulista 2026','https://stcdndev.blob.core.windows.net/lib/SEED2602/Edital-n-10---Provo-Paulista-2026-d8543432b23b459c88a1a77a19a6b83d.pdf'],sisu:['Inscrições do Sisu 2027, Governo Federal','https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/12/inscricoes-do-sisu-2027-comecam-dia-19-de-janeiro'],enemusp:['Resolução do Enem USP 2027, Fuvest','https://www.fuvest.br/wp-content/uploads/enem2027-resolucao.pdf'],unicamp:['Manual do Ingresso 2027, Comvest','https://elitecampinas.com.br/wp-content/uploads/2026/08/VU2027-Manual-do-Ingresso1.pdf']}).forEach(([k,f])=>INSTITUICOES.find(i=>i.id===k).fontes.unshift(f));
