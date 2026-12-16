/* =========================================================================
1. DADOS DE EXERCÍCIOS & GRUPOS MUSCULARES
   ========================================================================= */
const GROUP_INFO = {
  'Peito': 'Peitoral maior e menor, com ajuda de ombro anterior e tríceps.',
  'Costas': 'Dorsais, trapézio, romboides e lombar, com ajuda de bíceps.',
  'Ombro': 'Deltoides anterior, lateral e posterior.',
  'Bíceps': 'Bíceps braquial, braquial e braquiorradial.',
  'Tríceps': 'Tríceps braquial (cabeças longa, lateral e medial).',
  'Perna': 'Quadríceps, posteriores de coxa, adutores e panturrilha.',
  'Glúteo': 'Glúteo máximo, médio e mínimo.',
  'Core': 'Reto abdominal, oblíquos e transverso.',
  'Hyrox': 'Corpo inteiro, com foco em condicionamento e resistência.'
};
const GROUPS = Object.keys(GROUP_INFO);

const RAW = [
  ['Peito','Supino reto com barra','Barra','Deite no banco com os olhos alinhados à barra, escápulas juntas e pés firmes no chão.|Desça a barra com controle até a parte média do peito, cotovelos a cerca de 45° do tronco.|Empurre até estender os braços, sem travar os cotovelos.','Mantenha as escápulas coladas no banco durante toda a série.',['Supino reto com halteres','Supino inclinado com barra','Supino inclinado com halteres','Supino declinado com barra','Supino declinado com halteres','Supino no Smith','Supino reto na máquina','Supino com pegada neutra','Supino com pausa no peito']],
  ['Peito','Crucifixo reto com halteres','Halteres','Deite com os halteres acima do peito, palmas frente a frente e cotovelos levemente flexionados.|Abra os braços em arco até sentir o peito alongar.|Feche o movimento em arco, como se abraçasse uma árvore.','Não desça além da linha dos ombros para proteger a articulação.',['Crucifixo inclinado com halteres','Crucifixo declinado com halteres','Crucifixo na máquina (peck deck)','Crucifixo unilateral no cabo']],
  ['Peito','Crossover na polia alta','Cabo','Fique entre as polias com um pé à frente e o tronco levemente inclinado.|Com os cotovelos semiflexionados, leve as mãos para baixo e à frente até se cruzarem.|Volte devagar até alongar o peito.','Pense em juntar os cotovelos, não as mãos.',['Crossover na polia média','Crossover na polia baixa','Crossover unilateral','Crucifixo no cabo deitado']],
  ['Peito','Flexão de braço','Peso corporal','Apoie as mãos um pouco além da largura dos ombros, corpo alinhado da cabeça aos calcanhares.|Desça o peito até quase tocar o chão, cotovelos a 45°.|Empurre o chão até estender os braços, mantendo o abdômen contraído.','Se o quadril cair, reduza a amplitude ou apoie os joelhos.',['Flexão com pés elevados','Flexão inclinada (mãos elevadas)','Flexão com carga nas costas','Flexão arqueiro','Flexão com palmas','Flexão em argolas','Flexão declinada com pausa']],
  ['Peito','Mergulho nas paralelas (foco peito)','Peso corporal','Segure as barras, incline o tronco à frente e cruze os pés atrás.|Desça até os ombros ficarem na altura dos cotovelos.|Empurre para subir mantendo o tronco inclinado.','Quanto mais inclinado o tronco, mais peito e menos tríceps.',['Mergulho com carga','Mergulho assistido na máquina']],
  ['Peito','Pullover com halter','Halter','Deite transversal no banco segurando um halter com as duas mãos acima do peito.|Leve o halter para trás da cabeça com os braços semiestendidos.|Retorne até acima do peito contraindo o peitoral.','Mantenha as costelas baixas para não arquear a lombar.',['Pullover na polia','Pullover na máquina']],
  ['Peito','Chest press na máquina','Máquina','Ajuste o banco para que as manoplas fiquem na altura do meio do peito.|Empurre até estender os braços.|Retorne devagar sem deixar os pesos encostarem.','Ótimo para treinar perto da falha com segurança.',['Chest press unilateral','Chest press inclinado na máquina']],
  ['Peito','Svend press','Anilha','Segure uma anilha entre as palmas na altura do peito.|Estenda os braços à frente apertando a anilha.|Volte ao peito mantendo a pressão entre as mãos.','Aperte a anilha o tempo todo para manter o peito ativo.',[]],

  ['Costas','Barra fixa','Peso corporal','Segure a barra com pegada pronada, um pouco mais larga que os ombros.|Puxe o peito em direção à barra levando os cotovelos para baixo e para trás.|Desça controlando até estender os braços.','Comece o movimento tirando as escápulas de perto das orelhas.',['Barra fixa supinada (chin-up)','Barra fixa pegada neutra','Barra fixa com carga','Barra fixa assistida','Barra fixa pegada aberta','Barra fixa com pausa no topo']],
  ['Costas','Puxada frontal','Cabo','Sente com as coxas presas e segure a barra mais larga que os ombros.|Puxe a barra até a altura da clavícula com o peito aberto.|Suba devagar até alongar o dorso.','Evite balançar o tronco para trás para ganhar impulso.',['Puxada com triângulo','Puxada supinada','Puxada unilateral','Puxada com pegada neutra','Pulldown com braços estendidos','Puxada na máquina']],
  ['Costas','Remada curvada com barra','Barra','Com os joelhos semiflexionados e o tronco inclinado cerca de 45°, segure a barra.|Leve a barra em direção ao abdômen, cotovelos para trás.|Desça com controle mantendo a coluna neutra.','Olhe para o chão à frente, sem levantar o pescoço.',['Remada curvada supinada','Remada Pendlay','Remada curvada com halteres','Remada no Smith','Remada T-bar (cavalinho)']],
  ['Costas','Remada unilateral com halter (serrote)','Halter','Apoie um joelho e uma mão no banco, mantendo a coluna neutra.|Puxe o halter em direção ao quadril.|Desça alongando a dorsal sem girar o tronco.','Imagine puxar com o cotovelo, não com a mão.',['Remada unilateral no cabo','Remada unilateral na máquina']],
  ['Costas','Remada baixa no cabo','Cabo','Sente com os joelhos levemente flexionados e o peito aberto.|Puxe o triângulo até o abdômen unindo as escápulas.|Retorne devagar sem curvar as costas.','Faça uma pausa de um segundo com as escápulas unidas.',['Remada baixa com barra reta','Remada baixa unilateral','Remada sentada na máquina','Remada com peito apoiado na máquina']],
  ['Costas','Levantamento terra','Barra','Posicione a barra sobre o meio dos pés, mãos na largura dos ombros e coluna neutra.|Empurre o chão estendendo quadril e joelhos juntos, com a barra rente ao corpo.|Desça empurrando o quadril para trás e flexionando os joelhos.','Nunca arredonde a lombar; reduza a carga se isso acontecer.',['Terra sumô','Terra romeno','Terra com trap bar','Stiff com barra','Stiff com halteres','Good morning']],
  ['Costas','Face pull','Cabo','Ajuste a polia na altura do rosto e segure a corda.|Puxe a corda em direção ao rosto abrindo os cotovelos.|Retorne controlando o movimento.','Ótimo para a saúde dos ombros; use carga leve.',['Face pull com elástico']],
  ['Costas','Encolhimento com halteres','Halteres','Em pé, segure os halteres ao lado do corpo.|Eleve os ombros em direção às orelhas.|Desça devagar até alongar o trapézio.','Evite girar os ombros; suba e desça em linha reta.',['Encolhimento com barra','Encolhimento no Smith']],
  ['Costas','Hiperextensão','Banco','Posicione o quadril na borda do banco, pés presos.|Desça o tronco com a coluna neutra.|Suba até alinhar o corpo, sem hiperestender a lombar.','Suba até a linha do corpo, não além.',['Hiperextensão com carga','Hiperextensão 45°']],

  ['Ombro','Desenvolvimento militar com barra','Barra','Em pé, apoie a barra na altura da clavícula.|Empurre a barra acima da cabeça, contraindo glúteos e abdômen.|Desça até a clavícula com controle.','Passe a cabeça à frente da barra no topo do movimento.',['Desenvolvimento sentado com barra','Desenvolvimento no Smith','Push press']],
  ['Ombro','Desenvolvimento com halteres','Halteres','Sentado, segure os halteres na altura das orelhas.|Empurre até estender os braços sem bater os halteres.|Desça devagar até os cotovelos formarem 90°.','Mantenha o abdômen firme para não arquear a lombar.',['Desenvolvimento Arnold','Desenvolvimento unilateral','Desenvolvimento na máquina','Desenvolvimento sentado com pegada neutra']],
  ['Ombro','Elevação lateral com halteres','Halteres','Em pé, halteres ao lado do corpo e cotovelos levemente flexionados.|Eleve os braços lateralmente até a altura dos ombros.|Desça devagar sem balançar o corpo.','Leve os cotovelos, não as mãos, em direção ao teto.',['Elevação lateral no cabo','Elevação lateral inclinada','Elevação lateral na máquina','Elevação lateral unilateral apoiada']],
  ['Ombro','Elevação frontal com halteres','Halteres','Em pé, segure os halteres à frente das coxas.|Eleve um braço de cada vez até a altura dos ombros.|Desça com controle.','Evite impulso do quadril.',['Elevação frontal com barra','Elevação frontal na polia','Elevação frontal com anilha']],
  ['Ombro','Crucifixo inverso com halteres','Halteres','Incline o tronco à frente com os halteres abaixo do peito.|Abra os braços lateralmente apertando as escápulas.|Retorne devagar.','Cotovelos levemente flexionados e fixos durante toda a série.',['Crucifixo inverso na máquina','Crucifixo inverso no cabo','Crucifixo inverso inclinado no banco']],
  ['Ombro','Remada alta com barra','Barra','Segure a barra com pegada na largura dos ombros.|Suba a barra rente ao corpo até a altura do peito, cotovelos acima das mãos.|Desça controlando.','Não suba além da altura do peito se sentir desconforto no ombro.',['Remada alta com halteres','Remada alta no cabo']],
  ['Ombro','Landmine press','Barra','Segure a ponta da barra fixa no chão na altura do ombro.|Empurre a barra para cima e à frente até estender o braço.|Retorne com controle.','Boa opção para quem tem desconforto no desenvolvimento reto.',['Landmine press com as duas mãos']],

  ['Bíceps','Rosca direta com barra','Barra','Em pé, segure a barra com pegada supinada na largura dos ombros.|Flexione os cotovelos levando a barra até a altura do peito.|Desça devagar até estender os braços.','Cotovelos colados ao corpo, sem balançar o tronco.',['Rosca direta com barra EZ','Rosca direta no cabo','Rosca 21','Rosca com pegada aberta','Rosca com pegada fechada']],
  ['Bíceps','Rosca alternada com halteres','Halteres','Em pé, halteres ao lado do corpo com palmas para frente.|Flexione um braço de cada vez girando o punho para cima.|Desça devagar e alterne.','Gire o punho para cima durante a subida para ativar mais o bíceps.',['Rosca simultânea com halteres','Rosca martelo com halteres','Rosca martelo na corda','Rosca cross-body','Rosca inclinada no banco']],
  ['Bíceps','Rosca Scott','Barra EZ','Apoie os braços no banco Scott e segure a barra EZ.|Flexione os cotovelos até contrair o bíceps.|Desça devagar quase até estender os braços.','Não solte a parte de baixo; é onde o bíceps trabalha mais alongado.',['Rosca Scott com halter','Rosca Scott na máquina','Rosca Scott no cabo']],
  ['Bíceps','Rosca concentrada','Halter','Sentado, apoie o cotovelo na parte interna da coxa.|Flexione o braço levando o halter ao ombro.|Desça devagar até estender o braço.','Faça uma pausa de um segundo no topo.',['Rosca concentrada no cabo']],
  ['Bíceps','Rosca spider','Barra EZ','Deite de peito no banco inclinado com os braços soltos à frente.|Flexione os cotovelos contraindo o bíceps.|Desça devagar.','A posição elimina o impulso, então reduza a carga.',['Rosca spider com halteres']],
  ['Bíceps','Rosca inversa','Barra EZ','Segure a barra com pegada pronada.|Flexione os cotovelos mantendo os punhos firmes.|Desça controlando.','Também fortalece o antebraço.',['Rosca inversa no cabo','Rosca de punho','Rosca de punho inversa']],

  ['Tríceps','Tríceps testa com barra EZ','Barra EZ','Deitado, segure a barra EZ acima do peito com os braços estendidos.|Flexione somente os cotovelos levando a barra em direção à testa.|Estenda os braços de volta sem mover os ombros.','Cotovelos apontando para o teto, sem abrir.',['Tríceps testa com halteres','Tríceps testa no cabo','Tríceps testa no banco inclinado']],
  ['Tríceps','Tríceps pulley com barra','Cabo','Em pé, segure a barra na polia alta com cotovelos colados ao corpo.|Estenda os braços para baixo contraindo o tríceps.|Retorne até 90° de flexão.','Não deixe os cotovelos subirem para frente.',['Tríceps na corda','Tríceps pulley unilateral','Tríceps pulley com pegada supinada','Tríceps pulley com barra V']],
  ['Tríceps','Tríceps francês com halter','Halter','Sentado, segure um halter com as duas mãos acima da cabeça.|Flexione os cotovelos descendo o halter atrás da cabeça.|Estenda os braços de volta.','Mantenha os cotovelos fechados e apontando para cima.',['Tríceps francês unilateral','Tríceps francês na polia','Tríceps francês com barra EZ']],
  ['Tríceps','Mergulho no banco','Banco','Apoie as mãos no banco atrás do corpo, pernas à frente.|Flexione os cotovelos descendo o quadril.|Empurre para subir estendendo os braços.','Mantenha o quadril próximo ao banco.',['Mergulho no banco com pés elevados','Mergulho no banco com carga']],
  ['Tríceps','Tríceps coice com halter','Halter','Incline o tronco com o cotovelo flexionado a 90° e colado ao corpo.|Estenda o braço para trás.|Volte devagar.','Mantenha o braço parado; só o antebraço se move.',['Tríceps coice no cabo']],
  ['Tríceps','Supino fechado','Barra','Deite no banco e segure a barra com as mãos na largura dos ombros.|Desça a barra até o peito com os cotovelos próximos ao corpo.|Empurre estendendo os braços.','Não feche demais a pegada para poupar os punhos.',['Supino fechado com halteres','Supino fechado no Smith','Mergulho nas paralelas (foco tríceps)','Flexão diamante']],

  ['Perna','Agachamento livre','Barra','Apoie a barra nas costas, pés na largura dos ombros e pontas levemente abertas.|Desça empurrando o quadril para trás e os joelhos na direção dos pés.|Suba empurrando o chão com o corpo inteiro.','Mantenha o tronco firme e os calcanhares no chão.',['Agachamento frontal','Agachamento no Smith','Agachamento com pausa','Agachamento goblet','Agachamento búlgaro','Agachamento sumô','Agachamento hack','Agachamento na máquina','Agachamento no caixote','Agachamento pistol assistido']],
  ['Perna','Leg press 45°','Máquina','Sente com as costas e o quadril apoiados e os pés na plataforma.|Desça até os joelhos chegarem a cerca de 90°.|Empurre sem travar os joelhos no topo.','Não deixe o quadril desgrudar do banco na descida.',['Leg press horizontal','Leg press unilateral','Leg press com pés altos','Leg press com pés baixos']],
  ['Perna','Cadeira extensora','Máquina','Ajuste o encosto e o apoio das canelas.|Estenda os joelhos até contrair o quadríceps.|Desça devagar.','Faça uma pausa no topo para sentir a contração.',['Extensora unilateral','Extensora com pausa']],
  ['Perna','Mesa flexora','Máquina','Deite de bruços com o apoio logo acima dos calcanhares.|Flexione os joelhos trazendo o apoio em direção aos glúteos.|Retorne devagar.','Mantenha o quadril colado ao banco.',['Flexora sentada','Flexora em pé','Flexão nórdica']],
  ['Perna','Afundo com halteres','Halteres','Em pé, halteres ao lado do corpo.|Dê um passo à frente e desça até os dois joelhos formarem cerca de 90°.|Empurre o chão para voltar.','Passo longo foca glúteo; passo curto foca quadríceps.',['Afundo com barra','Afundo caminhando','Afundo reverso','Passada lateral','Step-up com halteres','Afundo no Smith']],
  ['Perna','Panturrilha em pé na máquina','Máquina','Posicione os ombros sob o apoio e a ponta dos pés na plataforma.|Suba o máximo possível nas pontas dos pés.|Desça alongando bem a panturrilha.','Amplitude completa e pausa no alto fazem a diferença.',['Panturrilha sentada','Panturrilha no leg press','Panturrilha unilateral','Panturrilha no degrau']],
  ['Perna','Cadeira adutora','Máquina','Sente com as pernas abertas e apoios na parte interna dos joelhos.|Feche as pernas contraindo a parte interna da coxa.|Abra devagar.','Controle a volta para não perder tensão.',['Adução no cabo']],

  ['Glúteo','Elevação pélvica com barra','Barra','Apoie as costas no banco com a barra sobre o quadril.|Suba o quadril até alinhar tronco e coxas.|Desça sem encostar totalmente o quadril no chão.','Queixo próximo ao peito e costelas baixas evitam arquear a lombar.',['Elevação pélvica na máquina','Elevação pélvica unilateral','Ponte de glúteo','Elevação pélvica com elástico']],
  ['Glúteo','Coice na polia','Cabo','Com a caneleira presa ao tornozelo, apoie as mãos na máquina.|Estenda a perna para trás contraindo o glúteo.|Retorne devagar.','Não arqueie a lombar para subir mais a perna.',['Coice na máquina','Coice com caneleira','Coice em quatro apoios']],
  ['Glúteo','Cadeira abdutora','Máquina','Sente com os apoios na parte externa dos joelhos.|Abra as pernas contra a resistência.|Feche devagar.','Incline levemente o tronco à frente para ativar mais o glúteo.',['Abdução no cabo','Abdução com elástico','Abdução lateral deitado']],

  ['Core','Crunch abdominal','Peso corporal','Deite com os joelhos flexionados e as mãos ao lado da cabeça.|Eleve os ombros do chão contraindo o abdômen.|Desça devagar sem relaxar totalmente.','Pense em aproximar as costelas do quadril.',['Crunch na polia','Crunch declinado','Crunch na máquina','Crunch com giro','Bicicleta no ar']],
  ['Core','Prancha','Peso corporal','Apoie antebraços e pontas dos pés, corpo alinhado.|Contraia abdômen e glúteos.|Mantenha a posição respirando normalmente.','Se a lombar afundar, reduza o tempo.',['Prancha lateral','Prancha com toque no ombro','Prancha com carga','Prancha dinâmica']],
  ['Core','Elevação de pernas','Peso corporal','Deitado, mantenha a lombar apoiada no chão.|Eleve as pernas até 90°.|Desça devagar sem encostar os pés.','Se a lombar levantar do chão, flexione os joelhos.',['Elevação de pernas na barra','Elevação de joelhos','Elevação de pernas na paralela']],
  ['Core','Roda abdominal','Roda','De joelhos, segure a roda à frente do corpo.|Role a roda para frente estendendo o corpo, abdômen firme.|Volte contraindo o abdômen.','Comece com amplitude curta e aumente aos poucos.',['Roda abdominal de joelhos']],
  ['Core','Russian twist','Peso corporal','Sentado com o tronco inclinado para trás e os pés elevados.|Gire o tronco levando as mãos de um lado ao outro.|Mantenha o abdômen contraído.','Gire o tronco inteiro, não só os braços.',['Russian twist com anilha','Lenhador no cabo']],
  ['Core','Dead bug','Peso corporal','Deite com braços e joelhos a 90° apontando para o teto.|Estenda braço e perna opostos sem tirar a lombar do chão.|Volte e alterne.','Respire expirando ao estender.',['Bird dog']],
  ['Core','Pallof press','Cabo','Em pé, lateral à polia, segure o cabo no peito.|Estenda os braços à frente resistindo à rotação.|Volte ao peito.','Quanto mais longe da polia, mais difícil.',['Pallof press ajoelhado']],

  ['Hyrox','SkiErg','Máquina','Fique em pé com os braços acima da cabeça segurando as alças.|Puxe as alças para baixo usando dorsais e quadril.|Retorne e repita em ritmo constante.','Use o corpo todo, não só os braços.',['SkiErg intervalado']],
  ['Hyrox','Sled push','Trenó','Segure o trenó com os braços estendidos e o tronco inclinado.|Empurre com passadas curtas e fortes.|Mantenha o tronco firme durante todo o percurso.','Passos curtos e rápidos rendem mais que passos longos.',['Sled push pesado','Sled push leve rápido']],
  ['Hyrox','Sled pull','Trenó','Fique de frente para o trenó segurando a corda.|Puxe a corda mão sobre mão, ou dê passos para trás.|Mantenha o quadril baixo e o peito aberto.','Use as pernas para ajudar a puxar.',['Sled pull com corda','Sled pull de costas (reverse drag)']],
  ['Hyrox','Burpee broad jump','Peso corporal','Faça um burpee completo.|Salte para frente com os dois pés ao se levantar.|Repita até completar a distância.','Salte para frente, não para cima.',['Burpee','Burpee sobre barra']],
  ['Hyrox','Remo ergômetro','Máquina','Sente com os pés presos e segure a alça.|Empurre com as pernas, incline o tronco e puxe a alça ao abdômen.|Volte na ordem inversa: braços, tronco, pernas.','As pernas fazem a maior parte da força.',['Remo intervalado','Remo 500 m']],
  ['Hyrox','Farmers carry','Halteres','Segure um peso em cada mão, ombros para trás.|Caminhe a distância com passos firmes e tronco ereto.|Apoie os pesos com controle.','Aperte a pegada o tempo todo.',['Farmers carry unilateral (suitcase)','Farmers carry com trap bar']],
  ['Hyrox','Afundo com sandbag','Sandbag','Apoie o sandbag nos ombros.|Dê um passo à frente e desça o joelho de trás perto do chão.|Empurre o chão e alterne as pernas.','Mantenha o tronco ereto com o peso firme nos ombros.',['Sandbag over shoulder','Sandbag carry']],
  ['Hyrox','Wall ball','Bola medicinal','Segure a bola no peito, de frente para a parede.|Agache e suba arremessando a bola ao alvo.|Receba a bola e já desça para a próxima repetição.','Use a extensão das pernas para jogar a bola.',['Wall ball leve','Thruster com halteres']],
  ['Hyrox','Corrida de 1 km','Corrida','Mantenha postura alta e passos curtos.|Respire em ritmo regular.|Mantenha o ritmo planejado até o fim.','Em prova de Hyrox você corre 1 km entre cada estação.',['Corrida intervalada de 400 m','Corrida contínua','Corrida em esteira inclinada','Tiros de 200 m']],
  ['Hyrox','Kettlebell swing','Kettlebell','Pés na largura dos ombros, kettlebell à frente.|Empurre o quadril para trás e lance a kettlebell à altura do peito.|Estenda o quadril com força e deixe o peso balançar de volta.','O movimento vem do quadril, não dos braços.',['Swing russo','Swing americano','Turkish get-up']],
  ['Hyrox','Assault bike','Bicicleta','Sente-se e segure as alças.|Pedale empurrando e puxando as alças ao mesmo tempo.|Controle o ritmo conforme o intervalo planejado.','Comece moderado, pois a resistência sobe com a velocidade.',['Bike intervalada']],
  ['Hyrox','Battle rope ondas alternadas','Corda naval','Em semiagachamento, segure uma ponta em cada mão.|Alterne os braços criando ondas.|Mantenha o ritmo.','Mantenha o core ativo e o quadril baixo.',['Battle rope slams']],
  ['Hyrox','Salto no caixote','Caixote','Fique de frente para o caixote.|Salte com os dois pés caindo suavemente sobre ele.|Desça com controle e repita.','Desça andando para poupar os tendões.',['Jump squat']]
];

const EXERCISES = [];
function guessEquip(n, d) {
  const x = n.toLowerCase();
  if (/halter/.test(x)) return 'Halteres';
  if (/cabo|polia|corda|pulley/.test(x)) return 'Cabo';
  if (/máquina|peck|extensora|flexora/.test(x)) return 'Máquina';
  if (/smith/.test(x)) return 'Smith';
  if (/barra ez/.test(x)) return 'Barra EZ';
  if (/barra/.test(x) && !/fixa/.test(x)) return 'Barra';
  if (/elástico/.test(x)) return 'Elástico';
  if (/carga|assistid/.test(x)) return d;
  return d;
}
RAW.forEach(([g, name, equip, steps, tip, vars]) => {
  const base = { id: EXERCISES.length, name, group: g, equip, steps: steps.split('|'), tip, video: '', variantOf: null };
  EXERCISES.push(base);
  vars.forEach(n => EXERCISES.push({ id: EXERCISES.length, name: n, group: g, equip: guessEquip(n, equip), steps: base.steps, tip, video: '', variantOf: name }));
});
const BY_NAME = new Map(EXERCISES.map(e => [e.name, e]));

/* ================= TIPOS DE TREINO (cards da primeira tela) ================= */
const POSTERIOR = /flexora|nórdica|stiff|romeno|good morning/i;
const MUSCLES = [
  { k: 'Peito', d: 'Peitoral completo', f: e => e.group === 'Peito' },
  { k: 'Costas', d: 'Dorsais e trapézio', f: e => e.group === 'Costas' },
  { k: 'Ombro', d: 'Deltoides em 3 cabeças', f: e => e.group === 'Ombro' },
  { k: 'Bíceps', d: 'Braço anterior', f: e => e.group === 'Bíceps' },
  { k: 'Tríceps', d: 'Braço posterior', f: e => e.group === 'Tríceps' },
  { k: 'Quadríceps', d: 'Frente e parte interna da coxa', f: e => e.group === 'Perna' && !POSTERIOR.test(e.name) && !/panturrilha/i.test(e.name) },
  { k: 'Posterior', d: 'Parte de trás da coxa', f: e => (e.group === 'Perna' || e.group === 'Costas') && POSTERIOR.test(e.name) },
  { k: 'Glúteo', d: 'Máximo, médio e mínimo', f: e => e.group === 'Glúteo' },
  { k: 'Panturrilha', d: 'Em pé, sentado e no leg', f: e => e.group === 'Perna' && /panturrilha/i.test(e.name) },
  { k: 'Hyrox', d: 'Força e condicionamento', f: e => e.group === 'Hyrox' }
];

/* ================= ESTADO & SESSÃO PERSISTENTE ================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);

let authSession = store.get('tr_auth', null);
try { localStorage.removeItem('tr_counts'); localStorage.removeItem('tr_sel'); } catch (e) { }

/* Cada perfil (e-mail) tem o próprio plano, registros e treinos feitos */
const DONE_TTL = 6 * 3600e3;
const userKey = () => 'tr:' + String((authSession && (authSession.email || authSession.user)) || 'visitante').trim().toLowerCase() + ':';
let plan, logs, done;

function loadUser() {
  const k = userKey();
  if (authSession) {
    /* dados de antes da separação por perfil vão para quem já estava usando */
    ['plan', 'logs'].forEach(n => {
      const old = store.get('tr_' + n, null);
      if (old !== null && store.get(k + n, null) === null) store.set(k + n, old);
      if (old !== null) try { localStorage.removeItem('tr_' + n); } catch (e) { }
    });
  }
  plan = store.get(k + 'plan', null);
  if (!plan || !plan.days || !plan.days.length) plan = { days: [{ id: uid(), name: 'Dia A', items: [] }] };
  plan.active = plan.days.some(d => d.id === plan.active) ? plan.active : plan.days[0].id;
  logs = store.get(k + 'logs', {});
  done = store.get(k + 'done', []);
  purgeDone();
}
function purgeDone() {
  const keep = done.filter(w => Date.now() - w.t < DONE_TTL), changed = keep.length !== done.length;
  done = keep;
  if (changed) store.set(userKey() + 'done', done);
  return changed;
}

const saveAll = () => {
  const k = userKey();
  store.set(k + 'plan', plan);
  store.set(k + 'logs', logs);
  store.set(k + 'done', done);
  store.set('tr_auth', authSession);
};

function setSession(session) {
  authSession = session;
  store.set('tr_auth', authSession);
  loadUser();
  if (typeof prog !== 'undefined') prog.ex = null;
}

function setLoggedIn(userLabel, email) {
  setSession({ loggedIn: true, user: userLabel || 'Atleta', email: email || '' });
  syncAuthUI();
}

function quickConnectGuest() {
  if (!authSession || !authSession.loggedIn) {
    setSession({ loggedIn: true, user: 'Atleta' });
    syncAuthUI();
  }
}

function logoutSession() {
  saveAll();
  setSession(null);
  syncAuthUI();
  showFeedback('Sessão encerrada.', 'info');
}

loadUser();

function syncAuthUI() {
  const sessionBox = document.getElementById('active-session-box');
  const userLabel = document.getElementById('session-user-label');
  const authTabs = document.getElementById('auth-tabs');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const authTitle = document.getElementById('auth-title');
  const authSubtitle = document.getElementById('auth-subtitle');

  if (authSession && authSession.loggedIn) {
    if (sessionBox) sessionBox.classList.remove('hidden');
    if (userLabel) userLabel.textContent = authSession.user;
    if (authTabs) authTabs.classList.add('hidden');
    if (loginForm) loginForm.classList.add('hidden');
    if (signupForm) signupForm.classList.add('hidden');
    if (authTitle) authTitle.textContent = `Olá, ${authSession.user}`;
    if (authSubtitle) authSubtitle.textContent = 'Você já está conectado. Acesse seus treinos quando quiser.';
  } else {
    if (sessionBox) sessionBox.classList.add('hidden');
    if (authTabs) authTabs.classList.remove('hidden');
    switchAuthMode('login');
  }
}

const activeDay = () => plan.days.find(d => d.id === plan.active);
const fmt = n => String(Math.round(n * 100) / 100).replace('.', ',');
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
const ddmm = t => { const d = new Date(t); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); };
const ico = {
  video: '<svg class="i" viewBox="0 0 24 24"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.2v9.4l-6-3.2"/></svg>',
  info: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  plus: '<svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check: '<svg class="i" viewBox="0 0 24 24" style="stroke-width:3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  play: '<svg class="i" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>'
};

/* ================= EFEITOS ================= */
function burst(x, y, n = 10) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'); s.className = 'spark';
    const a = Math.PI * 2 * i / n + Math.random() * .5, r = 30 + Math.random() * 34;
    s.style.left = x - 3 + 'px'; s.style.top = y - 3 + 'px';
    s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 750);
  }
}
let toastT;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2200);
}
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.rp,.btn,.style,.gbtn,.day,.ib,.tab,.seg button,.pick-b'); if (!el) return;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.style.overflow = 'hidden';
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
  const s = document.createElement('span'); s.className = 'ripple';
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  el.appendChild(s); setTimeout(() => s.remove(), 650);
}, { passive: true });

/* =========================================================================
2. TELA INICIAL: AUTENTICAÇÃO & CONSTELAÇÃO 3D INTERATIVA
   ========================================================================= */
function switchAuthMode(mode) {
  if (authSession && authSession.loggedIn) return;
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  hideFeedback();

  if (mode === 'login') {
    if (loginForm) loginForm.classList.remove('hidden');
    if (signupForm) signupForm.classList.add('hidden');
    if (tabLogin) tabLogin.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 bg-purple-600 text-white shadow-md shadow-purple-600/25 cursor-pointer';
    if (tabSignup) tabSignup.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 text-zinc-400 hover:text-zinc-200 cursor-pointer';
    if (title) title.textContent = 'Bem-vindo de volta';
    if (subtitle) subtitle.textContent = 'Acesse suas planilhas de musculação, ciclos de carga e simulados Hyrox.';
  } else {
    if (signupForm) signupForm.classList.remove('hidden');
    if (loginForm) loginForm.classList.add('hidden');
    if (tabSignup) tabSignup.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 bg-purple-600 text-white shadow-md shadow-purple-600/25 cursor-pointer';
    if (tabLogin) tabLogin.className = 'py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 text-zinc-400 hover:text-zinc-200 cursor-pointer';
    if (title) title.textContent = 'Crie sua conta de atleta';
    if (subtitle) subtitle.textContent = 'Monte treinos personalizados de força, hipertrofia e estações Hyrox.';
  }
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.classList.add('text-purple-400');
  } else {
    input.type = 'password';
    if (btn) btn.classList.remove('text-purple-400');
  }
}

function showFeedback(message, type = 'success') {
  const banner = document.getElementById('feedback-banner');
  const text = document.getElementById('feedback-text');
  const icon = document.getElementById('feedback-icon');
  if (!banner || !text) return;

  banner.classList.remove('hidden', 'bg-purple-500/15', 'border-purple-500/40', 'text-purple-200', 'bg-emerald-500/15', 'border-emerald-500/40', 'text-emerald-200');
  if (type === 'success') {
    banner.classList.add('bg-purple-500/15', 'border-purple-500/40', 'text-purple-200');
    if (icon) icon.textContent = '🔥';
  } else {
    banner.classList.add('bg-emerald-500/15', 'border-emerald-500/40', 'text-emerald-200');
    if (icon) icon.textContent = '✉️';
  }
  text.textContent = message;
}

function hideFeedback() {
  const b = document.getElementById('feedback-banner');
  if (b) b.classList.add('hidden');
}

function enterWorkoutApp() {
  if (!authSession || !authSession.loggedIn) setSession({ loggedIn: true, user: 'Atleta' });
  if (location.hash !== '#criar') {
    location.hash = '#criar';
  }
  route();
}

function handleAuthSubmit(event, mode) {
  event.preventDefault();
  if (mode === 'login') {
    const email = (document.getElementById('login-email')?.value || '').trim();
    setLoggedIn(email ? email.split('@')[0] : 'Atleta', email);
    showFeedback(`Login validado para ${email || 'Atleta'}! Sessão salva e conectada.`, 'success');
    enterWorkoutApp();
  } else {
    const name = (document.getElementById('signup-name')?.value || '').trim();
    const focusEl = document.getElementById('signup-focus');
    const focusText = focusEl?.options?.[focusEl.selectedIndex]?.text || 'Perfil padrão';

    setLoggedIn(name || 'Atleta', (document.getElementById('signup-email')?.value || '').trim());
    showFeedback(`Conta criada para ${name || 'Atleta'}! Perfil salvo em: ${focusText}.`, 'success');
    enterWorkoutApp();
  }
}

function triggerForgotPassword() {
  showFeedback('Link de redefinição de senha enviado para o seu e-mail cadastrado.', 'info');
}

function socialAuth(provider) {
  setLoggedIn(`Conta ${provider}`);
  showFeedback(`Conectado via ${provider}! Sessão mantida ativa.`, 'success');
  enterWorkoutApp();
}

/* ================= CANVAS DA GALÁXIA & CONSTELAÇÃO 3D ================= */
(function initConstellationCanvas() {
  const canvas = document.getElementById('fitness-constellation');
  const wrapper = document.getElementById('constellation-wrapper');
  if (!canvas || !wrapper) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let galaxyLayer = null;
  let moonLayer = null;

  const pointer = { x: -1000, y: -1000, normX: 0, normY: 0, smoothX: 0, smoothY: 0 };
  let cameraShake = 0;
  let popCount = 0;

  let deepStars = [];
  let brightStars = [];
  let cosmicDust = [];

  const FITNESS_TYPES = [
    { id: 'kettlebell', label: 'Kettlebell Ferro 24kg', tag: '+100 XP FORÇA', radius: 34 },
    { id: 'barbell', label: 'Barra Olímpica 200kg', tag: 'NEW PR! +200 XP', radius: 38 },
    { id: 'sled', label: 'Hyrox Sled Push 152kg', tag: 'HYROX PRO +250 XP', radius: 36 },
    { id: 'dumbbell', label: 'Halter Sextavado 40kg', tag: 'HIPERTROFIA +120 XP', radius: 33 },
    { id: 'wallball', label: 'Wall Ball Hyrox 9kg', tag: '100 REPS UNBROKEN', radius: 33 },
    { id: 'ergometer', label: 'Turbina SkiErg / RowErg', tag: 'PACE 1:38/500m', radius: 34 },
    { id: 'plate', label: 'Anilha Calibrada 25kg', tag: 'CARGA MÁXIMA', radius: 32 }
  ];

  let fitnessNodes = [];
  let fragments = [];
  let particles = [];
  let shockwaves = [];
  let floatingTexts = [];
  let meteors = [];

  const METEOR_INTERVAL_SEC = 40;
  let meteorTimerSec = METEOR_INTERVAL_SEC;

  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function buildPhotorealisticGalaxyLayer(w, h) {
    const off = document.createElement('canvas');
    const pad = 80;
    off.width = (w + pad * 2) * dpr;
    off.height = (h + pad * 2) * dpr;
    const octx = off.getContext('2d');
    octx.scale(dpr, dpr);

    const totalW = w + pad * 2;
    const totalH = h + pad * 2;
    const rand = seededRandom(90421);

    const baseGrad = octx.createRadialGradient(
      totalW * 0.65, totalH * 0.35, 30,
      totalW * 0.5, totalH * 0.5, Math.max(totalW, totalH) * 0.9
    );
    baseGrad.addColorStop(0, '#1d0b36');
    baseGrad.addColorStop(0.35, '#0f061f');
    baseGrad.addColorStop(0.72, '#07030e');
    baseGrad.addColorStop(1, '#030106');
    octx.fillStyle = baseGrad;
    octx.fillRect(0, 0, totalW, totalH);

    octx.save();
    octx.translate(totalW * 0.5, totalH * 0.48);
    octx.rotate(-0.56);

    const bandLength = Math.hypot(totalW, totalH) * 1.3;
    const bandWidth = Math.min(totalW, totalH) * 0.65;

    const outerBand = octx.createLinearGradient(0, -bandWidth, 0, bandWidth);
    outerBand.addColorStop(0, 'rgba(15, 6, 30, 0)');
    outerBand.addColorStop(0.25, 'rgba(88, 28, 135, 0.28)');
    outerBand.addColorStop(0.5, 'rgba(147, 51, 234, 0.48)');
    outerBand.addColorStop(0.75, 'rgba(88, 28, 135, 0.26)');
    outerBand.addColorStop(1, 'rgba(15, 6, 30, 0)');
    octx.fillStyle = outerBand;
    octx.fillRect(-bandLength / 2, -bandWidth, bandLength, bandWidth * 2);

    octx.globalCompositeOperation = 'screen';
    const nebulaPalette = [
      'rgba(168, 85, 247, 0.14)',
      'rgba(192, 132, 252, 0.11)',
      'rgba(126, 34, 206, 0.16)',
      'rgba(216, 180, 254, 0.08)',
      'rgba(107, 33, 168, 0.15)'
    ];

    for (let i = 0; i < 95; i++) {
      const cx = (rand() - 0.5) * bandLength * 0.95;
      const spreadY = (rand() - 0.5) * (rand() - 0.5) * bandWidth * 1.6;
      const radius = 55 + rand() * 150;
      const col = nebulaPalette[Math.floor(rand() * nebulaPalette.length)];

      const cloud = octx.createRadialGradient(cx, spreadY, 0, cx, spreadY, radius);
      cloud.addColorStop(0, col);
      cloud.addColorStop(0.55, col.replace(/0\.\d+/, '0.04'));
      cloud.addColorStop(1, 'rgba(0,0,0,0)');
      octx.fillStyle = cloud;
      octx.beginPath();
      octx.arc(cx, spreadY, radius, 0, Math.PI * 2);
      octx.fill();
    }

    const coreGlow = octx.createRadialGradient(totalW * 0.1, 0, 10, totalW * 0.1, 0, bandWidth * 0.72);
    coreGlow.addColorStop(0, 'rgba(243, 232, 255, 0.36)');
    coreGlow.addColorStop(0.3, 'rgba(192, 132, 252, 0.24)');
    coreGlow.addColorStop(0.65, 'rgba(124, 58, 237, 0.1)');
    coreGlow.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = coreGlow;
    octx.beginPath();
    octx.ellipse(totalW * 0.1, 0, bandLength * 0.36, bandWidth * 0.55, 0, 0, Math.PI * 2);
    octx.fill();

    octx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 42; i++) {
      const rx = (rand() - 0.5) * bandLength * 0.9;
      const ry = (rand() - 0.5) * bandWidth * 0.42;
      const rw = 60 + rand() * 140;
      const rh = 18 + rand() * 45;
      const rot = (rand() - 0.5) * 0.35;

      octx.save();
      octx.translate(rx, ry);
      octx.rotate(rot);
      const darkGrad = octx.createRadialGradient(0, 0, 2, 0, 0, rw);
      darkGrad.addColorStop(0, 'rgba(4, 2, 8, 0.72)');
      darkGrad.addColorStop(0.55, 'rgba(7, 3, 14, 0.42)');
      darkGrad.addColorStop(1, 'rgba(4, 2, 8, 0)');
      octx.fillStyle = darkGrad;
      octx.beginPath();
      octx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
      octx.fill();
      octx.restore();
    }

    for (let i = 0; i < 2400; i++) {
      const sx = (rand() - 0.5) * bandLength;
      const sy = (rand() - 0.5) * (rand() - 0.5) * bandWidth * 1.9;
      const sz = rand() * 1.15 + 0.2;
      const alpha = rand() * 0.75 + 0.15;
      octx.fillStyle = rand() > 0.35
        ? `rgba(243, 232, 255, ${alpha})`
        : `rgba(192, 132, 252, ${alpha})`;
      octx.fillRect(sx, sy, sz, sz);
    }

    octx.restore();

    const horizonGlow = octx.createLinearGradient(0, totalH * 0.65, 0, totalH);
    horizonGlow.addColorStop(0, 'rgba(88, 28, 135, 0)');
    horizonGlow.addColorStop(0.7, 'rgba(59, 7, 100, 0.25)');
    horizonGlow.addColorStop(1, 'rgba(3, 1, 6, 0.92)');
    octx.fillStyle = horizonGlow;
    octx.fillRect(0, totalH * 0.65, totalW, totalH * 0.35);

    return off;
  }

  function buildPhotorealisticMoonLayer(radius) {
    const size = radius * 6;
    const off = document.createElement('canvas');
    off.width = size * dpr;
    off.height = size * dpr;
    const mctx = off.getContext('2d');
    mctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const rand = seededRandom(7731);

    const corona = mctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 2.9);
    corona.addColorStop(0, 'rgba(233, 213, 255, 0.42)');
    corona.addColorStop(0.25, 'rgba(168, 85, 247, 0.22)');
    corona.addColorStop(0.6, 'rgba(107, 33, 168, 0.08)');
    corona.addColorStop(1, 'rgba(0, 0, 0, 0)');
    mctx.fillStyle = corona;
    mctx.beginPath();
    mctx.arc(cx, cy, radius * 2.9, 0, Math.PI * 2);
    mctx.fill();

    mctx.save();
    mctx.beginPath();
    mctx.arc(cx, cy, radius, 0, Math.PI * 2);
    mctx.clip();

    const lunarBase = mctx.createRadialGradient(
      cx - radius * 0.35, cy - radius * 0.35, radius * 0.1,
      cx, cy, radius * 1.15
    );
    lunarBase.addColorStop(0, '#faf5ff');
    lunarBase.addColorStop(0.45, '#d8b4fe');
    lunarBase.addColorStop(0.78, '#7e22ce');
    lunarBase.addColorStop(1, '#240b42');
    mctx.fillStyle = lunarBase;
    mctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    const maria = [
      { x: -0.25, y: -0.2, rx: 0.38, ry: 0.28, rot: 0.4 },
      { x: 0.18, y: -0.28, rx: 0.3, ry: 0.22, rot: -0.2 },
      { x: -0.1, y: 0.15, rx: 0.35, ry: 0.25, rot: 0.15 },
      { x: 0.25, y: 0.22, rx: 0.24, ry: 0.2, rot: -0.5 }
    ];
    for (const m of maria) {
      mctx.save();
      mctx.translate(cx + m.x * radius, cy + m.y * radius);
      mctx.rotate(m.rot);
      const mGrad = mctx.createRadialGradient(0, 0, 2, 0, 0, m.rx * radius);
      mGrad.addColorStop(0, 'rgba(46, 16, 101, 0.42)');
      mGrad.addColorStop(0.7, 'rgba(59, 7, 100, 0.25)');
      mGrad.addColorStop(1, 'rgba(59, 7, 100, 0)');
      mctx.fillStyle = mGrad;
      mctx.beginPath();
      mctx.ellipse(0, 0, m.rx * radius, m.ry * radius, 0, 0, Math.PI * 2);
      mctx.fill();
      mctx.restore();
    }

    for (let i = 0; i < 38; i++) {
      const angle = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * radius * 0.88;
      const crX = cx + Math.cos(angle) * dist;
      const crY = cy + Math.sin(angle) * dist;
      const crR = 1.5 + rand() * (radius * 0.14);

      mctx.beginPath();
      mctx.arc(crX, crY, crR, 0, Math.PI * 2);
      mctx.fillStyle = 'rgba(30, 10, 60, 0.28)';
      mctx.fill();

      mctx.beginPath();
      mctx.arc(crX + crR * 0.18, crY + crR * 0.18, crR * 0.92, 0, Math.PI * 2);
      mctx.strokeStyle = 'rgba(250, 245, 255, 0.35)';
      mctx.lineWidth = 0.9;
      mctx.stroke();
    }

    const shadowGrad = mctx.createRadialGradient(
      cx - radius * 0.48, cy - radius * 0.32, radius * 0.45,
      cx - radius * 0.15, cy - radius * 0.1, radius * 1.15
    );
    shadowGrad.addColorStop(0, 'rgba(5, 2, 12, 0)');
    shadowGrad.addColorStop(0.68, 'rgba(8, 3, 18, 0.45)');
    shadowGrad.addColorStop(1, 'rgba(4, 1, 10, 0.88)');
    mctx.fillStyle = shadowGrad;
    mctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    mctx.restore();

    mctx.beginPath();
    mctx.arc(cx, cy, radius, Math.PI * 0.65, Math.PI * 1.75);
    mctx.strokeStyle = 'rgba(243, 232, 255, 0.55)';
    mctx.lineWidth = 1.4;
    mctx.stroke();

    return { canvas: off, size, radius };
  }

  function resizeCanvas() {
    const rect = wrapper.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    galaxyLayer = buildPhotorealisticGalaxyLayer(width, height);
    const moonRadius = Math.max(30, Math.min(width, height) * 0.072);
    moonLayer = buildPhotorealisticMoonLayer(moonRadius);

    initStars();
    if (fitnessNodes.length === 0) {
      initFitnessNodes();
    } else {
      fitnessNodes.forEach((node, i) => {
        const anchor = getAnchorPosition(i);
        node.baseX = anchor.x;
        node.baseY = anchor.y;
      });
    }
  }
  window.resizeIntroCanvas = resizeCanvas;

  function initStars() {
    deepStars = [];
    brightStars = [];
    cosmicDust = [];

    const area = width * height;
    const deepCount = Math.floor(area / 1800);
    const brightCount = Math.floor(area / 14000);

    for (let i = 0; i < deepCount; i++) {
      deepStars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.75 + 0.2,
        speed: Math.random() * 0.003 + 0.001,
        phase: Math.random() * Math.PI * 2,
        depth: 0.25 + Math.random() * 0.75,
        hue: Math.random() > 0.4 ? '243, 232, 255' : '192, 132, 252'
      });
    }

    for (let i = 0; i < brightCount; i++) {
      brightStars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.8 + Math.random() * 1.7,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0025 + Math.random() * 0.002,
        depth: 0.8 + Math.random() * 0.6,
        tint: Math.random() > 0.35 ? '#f5d0fe' : '#e0e7ff'
      });
    }

    for (let i = 0; i < 28; i++) {
      cosmicDust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.08 - Math.random() * 0.16,
        radius: 1.5 + Math.random() * 3.2,
        alpha: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function getAnchorPosition(index) {
    const safeTop = 100;
    const safeBottom = height - 220;
    const usableHeight = Math.max(180, safeBottom - safeTop);
    const safeLeft = 68;
    const safeRight = width - 68;
    const usableWidth = Math.max(200, safeRight - safeLeft);

    const layout = [
      { nx: 0.17, ny: 0.20 },
      { nx: 0.48, ny: 0.15 },
      { nx: 0.82, ny: 0.24 },
      { nx: 0.28, ny: 0.56 },
      { nx: 0.67, ny: 0.52 },
      { nx: 0.16, ny: 0.86 },
      { nx: 0.84, ny: 0.85 }
    ];

    const pos = layout[index % layout.length];
    return {
      x: safeLeft + pos.nx * usableWidth,
      y: safeTop + pos.ny * usableHeight
    };
  }

  function initFitnessNodes() {
    fitnessNodes = FITNESS_TYPES.map((item, idx) => {
      const anchor = getAnchorPosition(idx);
      return {
        ...item,
        baseX: anchor.x,
        baseY: anchor.y,
        x: anchor.x,
        y: anchor.y,
        orbitRadiusX: 10 + Math.random() * 14,
        orbitRadiusY: 9 + Math.random() * 13,
        orbitSpeed: (0.0006 + Math.random() * 0.0005) * (idx % 2 === 0 ? 1 : -1),
        angle: (idx * Math.PI * 2) / FITNESS_TYPES.length,
        rotAngle: (Math.random() - 0.5) * 0.35,
        rotSpeed: (Math.random() - 0.5) * 0.0008,
        state: 'active',
        respawnAt: 0,
        scale: 1,
        hovered: false
      };
    });
  }

  function drawRealisticFitnessObject(ctx, node, now) {
    const r = node.radius;
    ctx.save();

    const aura = ctx.createRadialGradient(0, 0, r * 0.25, 0, 0, r * 1.65);
    aura.addColorStop(0, node.hovered ? 'rgba(192, 132, 252, 0.55)' : 'rgba(147, 51, 234, 0.28)');
    aura.addColorStop(0.6, 'rgba(88, 28, 135, 0.12)');
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.65, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(node.rotAngle + Math.sin(now * 0.0012 + node.angle) * 0.08);

    switch (node.id) {
      case 'kettlebell': {
        const handleGrad = ctx.createLinearGradient(-r * 0.5, -r * 0.85, r * 0.5, -r * 0.1);
        handleGrad.addColorStop(0, '#e9d5ff');
        handleGrad.addColorStop(0.3, '#52525b');
        handleGrad.addColorStop(0.7, '#18181b');
        handleGrad.addColorStop(1, '#a855f7');

        ctx.beginPath();
        ctx.arc(0, -r * 0.34, r * 0.44, Math.PI * 0.92, Math.PI * 0.08, false);
        ctx.lineWidth = r * 0.2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = handleGrad;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, -r * 0.34, r * 0.44, Math.PI * 1.15, Math.PI * 1.75, false);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.stroke();

        const bellGrad = ctx.createRadialGradient(-r * 0.24, -r * 0.02, r * 0.06, 0, r * 0.22, r * 0.72);
        bellGrad.addColorStop(0, '#71717a');
        bellGrad.addColorStop(0.35, '#27272a');
        bellGrad.addColorStop(0.8, '#09090b');
        bellGrad.addColorStop(1, '#6b21a8');

        ctx.beginPath();
        ctx.arc(0, r * 0.22, r * 0.64, 0, Math.PI * 2);
        ctx.fillStyle = bellGrad;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)';
        ctx.stroke();

        ctx.fillStyle = '#9333ea';
        ctx.fillRect(-r * 0.46, -r * 0.25, r * 0.16, r * 0.1);
        ctx.fillRect(r * 0.3, -r * 0.25, r * 0.16, r * 0.1);

        ctx.fillStyle = 'rgba(233, 213, 255, 0.85)';
        ctx.font = `800 ${Math.round(r * 0.32)}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24', 0, r * 0.25);
        break;
      }

      case 'dumbbell': {
        ctx.rotate(-0.55);
        const shaftGrad = ctx.createLinearGradient(0, -r * 0.14, 0, r * 0.14);
        shaftGrad.addColorStop(0, '#f4f4f5');
        shaftGrad.addColorStop(0.45, '#71717a');
        shaftGrad.addColorStop(0.8, '#18181b');
        shaftGrad.addColorStop(1, '#c084fc');
        ctx.fillStyle = shaftGrad;
        ctx.fillRect(-r * 0.55, -r * 0.12, r * 1.1, r * 0.24);

        ctx.strokeStyle = 'rgba(9, 9, 11, 0.55)';
        ctx.lineWidth = 1;
        for (let kx = -r * 0.32; kx <= r * 0.32; kx += 3.5) {
          ctx.beginPath();
          ctx.moveTo(kx, -r * 0.11);
          ctx.lineTo(kx + 2, r * 0.11);
          ctx.stroke();
        }

        [-1, 1].forEach((side) => {
          const hx = side * r * 0.62;
          const headGrad = ctx.createLinearGradient(hx - r * 0.24, -r * 0.52, hx + r * 0.24, r * 0.52);
          headGrad.addColorStop(0, '#52525b');
          headGrad.addColorStop(0.35, '#18181b');
          headGrad.addColorStop(0.85, '#09090b');
          headGrad.addColorStop(1, '#7e22ce');

          ctx.beginPath();
          ctx.roundRect(hx - r * 0.24, -r * 0.48, r * 0.48, r * 0.96, 5);
          ctx.fillStyle = headGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(192, 132, 252, 0.5)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.fillStyle = '#a855f7';
          ctx.fillRect(hx - r * 0.24, -r * 0.08, r * 0.48, r * 0.16);
        });
        break;
      }

      case 'wallball': {
        const ballGrad = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.08, 0, 0, r * 0.85);
        ballGrad.addColorStop(0, '#52525b');
        ballGrad.addColorStop(0.4, '#1f1b2e');
        ballGrad.addColorStop(0.85, '#09090b');
        ballGrad.addColorStop(1, '#7e22ce');

        ctx.beginPath();
        ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
        ctx.fillStyle = ballGrad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(216, 180, 254, 0.5)';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([3, 2.5]);
        ctx.beginPath();
        ctx.arc(-r * 0.46, 0, r * 0.68, -0.85, 0.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r * 0.46, 0, r * 0.68, Math.PI - 0.85, Math.PI + 0.85);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#f3e8ff';
        ctx.font = `800 ${Math.round(r * 0.28)}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('9KG', 0, 0);
        break;
      }

      case 'plate': {
        ctx.save();
        ctx.rotate(0.25);
        ctx.beginPath();
        ctx.ellipse(3, 2, r * 0.78, r * 0.88, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#09090b';
        ctx.fill();

        const plateGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 0.88);
        plateGrad.addColorStop(0, '#581c87');
        plateGrad.addColorStop(0.45, '#1e1035');
        plateGrad.addColorStop(0.85, '#0c0814');
        plateGrad.addColorStop(1, '#c084fc');

        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.78, r * 0.88, 0, 0, Math.PI * 2);
        ctx.fillStyle = plateGrad;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#c084fc';
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.56, r * 0.64, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        const hubGrad = ctx.createLinearGradient(-r * 0.25, -r * 0.25, r * 0.25, r * 0.25);
        hubGrad.addColorStop(0, '#ffffff');
        hubGrad.addColorStop(0.5, '#71717a');
        hubGrad.addColorStop(1, '#27272a');
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.24, r * 0.28, 0, 0, Math.PI * 2);
        ctx.fillStyle = hubGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.11, r * 0.13, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#050308';
        ctx.fill();
        ctx.restore();
        break;
      }

      case 'barbell': {
        ctx.rotate(-0.32);
        const barGrad = ctx.createLinearGradient(0, -3, 0, 3);
        barGrad.addColorStop(0, '#ffffff');
        barGrad.addColorStop(0.5, '#71717a');
        barGrad.addColorStop(1, '#a855f7');
        ctx.fillStyle = barGrad;
        ctx.fillRect(-r * 1.15, -2.2, r * 2.3, 4.4);

        [-1, 1].forEach((dir) => {
          const plates = [
            { offset: 0.58, w: 0.13, h: 0.68, color: '#6b21a8' },
            { offset: 0.73, w: 0.12, h: 0.58, color: '#9333ea' },
            { offset: 0.87, w: 0.10, h: 0.46, color: '#c084fc' }
          ];
          plates.forEach((p) => {
            const px = dir * r * p.offset - (dir === 1 ? 0 : r * p.w);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.roundRect(px, -r * p.h, r * p.w, r * p.h * 2, 2.5);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.45)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          });
          ctx.fillStyle = '#e4e4e7';
          ctx.fillRect(dir * r * 0.99 - (dir === 1 ? 0 : 4), -r * 0.2, 4, r * 0.4);
        });
        break;
      }

      case 'sled': {
        ctx.strokeStyle = '#d4d4d8';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-r * 0.95, r * 0.48);
        ctx.lineTo(r * 0.85, r * 0.48);
        ctx.quadraticCurveTo(r * 1.12, r * 0.48, r * 1.08, r * 0.24);
        ctx.stroke();

        ctx.fillStyle = '#18181b';
        ctx.fillRect(-r * 0.65, r * 0.28, r * 1.35, r * 0.18);

        for (let stack = 0; stack < 3; stack++) {
          const sy = r * 0.15 - stack * r * 0.14;
          ctx.fillStyle = stack % 2 === 0 ? '#7e22ce' : '#3b0764';
          ctx.beginPath();
          ctx.roundRect(-r * 0.36, sy, r * 0.72, r * 0.12, 2);
          ctx.fill();
          ctx.strokeStyle = '#d8b4fe';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        [-0.58, 0.46].forEach((px) => {
          ctx.strokeStyle = '#a1a1aa';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(r * px, r * 0.32);
          ctx.lineTo(r * (px - 0.1), -r * 0.65);
          ctx.stroke();

          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(r * (px - 0.05), -r * 0.25);
          ctx.lineTo(r * (px - 0.1), -r * 0.65);
          ctx.stroke();
        });
        break;
      }

      case 'ergometer': {
        const cageGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r * 0.82);
        cageGrad.addColorStop(0, '#3f3f46');
        cageGrad.addColorStop(0.6, '#18181b');
        cageGrad.addColorStop(1, '#581c87');

        ctx.beginPath();
        ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = cageGrad;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#c084fc';
        ctx.stroke();

        ctx.save();
        ctx.rotate(now * 0.005);
        for (let b = 0; b < 8; b++) {
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = b % 2 === 0 ? 'rgba(168, 85, 247, 0.7)' : 'rgba(228, 228, 231, 0.45)';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(r * 0.62, -r * 0.12);
          ctx.lineTo(r * 0.56, r * 0.12);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        ctx.beginPath();
        ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = '#09090b';
        ctx.fill();
        ctx.strokeStyle = '#e9d5ff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        break;
      }
    }

    ctx.restore();
  }

  function popFitnessNode(node) {
    if (node.state !== 'active') return;

    node.state = 'popped';
    node.respawnAt = performance.now() + 4000;
    node.hovered = false;
    cameraShake = 7;

    popCount++;
    const counterEl = document.getElementById('pop-counter');
    if (counterEl) counterEl.textContent = popCount;

    shockwaves.push({
      x: node.x,
      y: node.y,
      radius: node.radius * 0.35,
      maxRadius: node.radius * 3.1,
      alpha: 0.95,
      lineWidth: 2.5
    });
    shockwaves.push({
      x: node.x,
      y: node.y,
      radius: node.radius * 0.2,
      maxRadius: node.radius * 2.0,
      alpha: 0.75,
      lineWidth: 1.4
    });

    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
      const speed = 2.5 + Math.random() * 5.8;
      fragments.push({
        x: node.x,
        y: node.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        size: 4 + Math.random() * 6,
        alpha: 1,
        color: i % 3 === 0 ? '#a855f7' : i % 3 === 1 ? '#3f3f46' : '#e9d5ff'
      });
    }

    for (let i = 0; i < 32; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 6.5;
      particles.push({
        x: node.x,
        y: node.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 3,
        alpha: 1,
        decay: 0.018 + Math.random() * 0.018,
        color: i % 2 === 0 ? '#c084fc' : '#ffffff'
      });
    }

    floatingTexts.push({
      x: node.x,
      y: node.y - 12,
      vy: -1.35,
      text: node.tag,
      subtext: node.label,
      alpha: 1
    });
  }

  window.spawnAmpouleMeteor = function () {
    meteorTimerSec = METEOR_INTERVAL_SEC;
    updateCountdownUI();

    const fromRight = Math.random() > 0.3;
    const startX = fromRight ? width + 70 : -70;
    const startY = 35 + Math.random() * (height * 0.25);
    const endX = fromRight ? -110 : width + 110;
    const endY = startY + height * 0.48 + Math.random() * 80;

    const dx = endX - startX;
    const dy = endY - startY;
    const dist = Math.hypot(dx, dy);
    const speed = 6.4;

    meteors.push({
      x: startX,
      y: startY,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed,
      angle: Math.atan2(dy, dx),
      trail: [],
      life: 0,
      maxLife: dist / speed + 24
    });
  };

  function drawSteroidAmpoule(ctx, meteor, now) {
    ctx.save();
    ctx.translate(meteor.x, meteor.y);
    ctx.rotate(meteor.angle);

    const aura = ctx.createRadialGradient(2, 0, 2, 0, 0, 44);
    aura.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
    aura.addColorStop(0.22, 'rgba(216, 180, 254, 0.85)');
    aura.addColorStop(0.55, 'rgba(147, 51, 234, 0.45)');
    aura.addColorStop(1, 'rgba(88, 28, 135, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(-20, -7.5, 25, 15, 3.5);
    ctx.fillStyle = 'rgba(243, 232, 255, 0.22)';
    ctx.fill();

    const liquidGrad = ctx.createLinearGradient(-18, -6, 0, 6);
    liquidGrad.addColorStop(0, '#e879f9');
    liquidGrad.addColorStop(0.5, '#9333ea');
    liquidGrad.addColorStop(1, '#581c87');
    ctx.beginPath();
    ctx.roundRect(-18.5, -6, 17, 12, 2.5);
    ctx.fillStyle = liquidGrad;
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(-13, -5.8, 6.5, 11.6);
    ctx.fillStyle = '#6b21a8';
    ctx.fillRect(-11.2, -4, 1.4, 8);
    ctx.fillRect(-8.8, -4, 1.4, 5);

    const bOffset = Math.sin(now * 0.02) * 1.5;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(-4.5, -2 + bOffset, 1.3, 0, Math.PI * 2);
    ctx.arc(-15.5, 2 - bOffset, 1.0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(-20, -7.5, 25, 15, 3.5);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-17, -5.2);
    ctx.lineTo(2, -5.2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(5, -7.5);
    ctx.lineTo(10.5, -3.5);
    ctx.lineTo(17.5, -3.5);
    ctx.arc(17.5, 0, 3.5, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(10.5, 3.5);
    ctx.lineTo(5, 7.5);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(9, -4.6);
    ctx.lineTo(9, 4.6);
    ctx.strokeStyle = '#e879f9';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.restore();
  }

  function updateCountdownUI() {
    const el = document.getElementById('meteor-countdown');
    if (el) el.textContent = `(${meteorTimerSec}s)`;
  }

  setInterval(() => {
    const intro = document.getElementById('intro');
    if (intro && intro.hidden) return;
    meteorTimerSec--;
    if (meteorTimerSec <= 0) {
      window.spawnAmpouleMeteor();
    } else {
      updateCountdownUI();
    }
  }, 1000);

  function animate(now) {
    const intro = document.getElementById('intro');
    if (intro && !intro.hidden && width > 0 && height > 0) {
      ctx.save();

      pointer.smoothX += (pointer.normX - pointer.smoothX) * 0.06;
      pointer.smoothY += (pointer.normY - pointer.smoothY) * 0.06;

      if (cameraShake > 0.1) {
        const sx = (Math.random() - 0.5) * cameraShake;
        const sy = (Math.random() - 0.5) * cameraShake;
        ctx.translate(sx, sy);
        cameraShake *= 0.86;
      }

      if (galaxyLayer) {
        const breathe = 1 + Math.sin(now * 0.0004) * 0.015;
        const gx = -80 - pointer.smoothX * 18;
        const gy = -80 - pointer.smoothY * 18;
        ctx.save();
        ctx.translate(width / 2, height / 2);
        ctx.scale(breathe, breathe);
        ctx.translate(-width / 2, -height / 2);
        ctx.drawImage(galaxyLayer, gx, gy, width + 160, height + 160);
        ctx.restore();
      }

      if (moonLayer) {
        const moonX = width * 0.77 - moonLayer.size / 2 - pointer.smoothX * 26;
        const moonY = height * 0.19 - moonLayer.size / 2 - pointer.smoothY * 26;
        ctx.drawImage(moonLayer.canvas, moonX, moonY, moonLayer.size, moonLayer.size);
      }

      for (const s of deepStars) {
        const twinkle = 0.45 + 0.55 * Math.sin(now * s.speed + s.phase);
        const sx = (s.x - pointer.smoothX * 14 * s.depth + width) % width;
        const sy = (s.y - pointer.smoothY * 14 * s.depth + height) % height;

        ctx.fillStyle = `rgba(${s.hue}, ${s.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const bs of brightStars) {
        const pulse = 0.65 + 0.35 * Math.sin(now * bs.speed + bs.phase);
        const bx = (bs.x - pointer.smoothX * 24 * bs.depth + width) % width;
        const by = (bs.y - pointer.smoothY * 24 * bs.depth + height) % height;

        ctx.save();
        ctx.translate(bx, by);
        ctx.globalAlpha = pulse;

        const spikeLen = bs.size * 5.2;
        const gradH = ctx.createLinearGradient(-spikeLen, 0, spikeLen, 0);
        gradH.addColorStop(0, 'rgba(255,255,255,0)');
        gradH.addColorStop(0.5, bs.tint);
        gradH.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = gradH;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-spikeLen, 0);
        ctx.lineTo(spikeLen, 0);
        ctx.stroke();

        const gradV = ctx.createLinearGradient(0, -spikeLen, 0, spikeLen);
        gradV.addColorStop(0, 'rgba(255,255,255,0)');
        gradV.addColorStop(0.5, bs.tint);
        gradV.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = gradV;
        ctx.beginPath();
        ctx.moveTo(0, -spikeLen);
        ctx.lineTo(0, spikeLen);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, bs.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const d of cosmicDust) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) d.y = height + 10;
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;

        const a = d.alpha * (0.6 + 0.4 * Math.sin(now * 0.002 + d.phase));
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.radius * 2.5);
        g.addColorStop(0, `rgba(216, 180, 254, ${a})`);
        g.addColorStop(1, 'rgba(168, 85, 247, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const node of fitnessNodes) {
        if (node.state === 'popped') {
          if (now >= node.respawnAt) {
            node.state = 'spawning';
            node.scale = 0.05;
            shockwaves.push({
              x: node.x,
              y: node.y,
              radius: 4,
              maxRadius: node.radius * 1.6,
              alpha: 0.65,
              lineWidth: 1.6
            });
          } else {
            continue;
          }
        }

        if (node.state === 'spawning') {
          node.scale += (1 - node.scale) * 0.14;
          if (node.scale > 0.985) {
            node.scale = 1;
            node.state = 'active';
          }
        }

        node.angle += node.orbitSpeed * 16;
        node.rotAngle += node.rotSpeed * 16;
        node.x = node.baseX + Math.cos(node.angle) * node.orbitRadiusX - pointer.smoothX * 32;
        node.y = node.baseY + Math.sin(node.angle) * node.orbitRadiusY - pointer.smoothY * 32;
      }

      const visibleNodes = fitnessNodes.filter(n => n.state !== 'popped');
      for (let i = 0; i < visibleNodes.length; i++) {
        for (let j = i + 1; j < visibleNodes.length; j++) {
          const a = visibleNodes[i];
          const b = visibleNodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const maxDist = Math.max(width, height) * 0.45;

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.38 * Math.min(a.scale, b.scale);
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(216, 180, 254, ${opacity})`);
            grad.addColorStop(0.5, `rgba(147, 51, 234, ${opacity * 0.45})`);
            grad.addColorStop(1, `rgba(216, 180, 254, ${opacity})`);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      for (const node of visibleNodes) {
        ctx.save();
        ctx.translate(node.x, node.y);
        const hoverScale = node.hovered ? 1.16 : 1;
        ctx.scale(node.scale * hoverScale, node.scale * hoverScale);

        drawRealisticFitnessObject(ctx, node, now);

        if (node.hovered) {
          ctx.font = '600 11px Inter, sans-serif';
          const textWidth = ctx.measureText(node.label).width;
          const pillW = textWidth + 20;
          const pillH = 24;
          const pillY = node.radius + 12;

          ctx.fillStyle = 'rgba(7, 4, 14, 0.88)';
          ctx.beginPath();
          ctx.roundRect(-pillW / 2, pillY, pillW, pillH, 999);
          ctx.fill();
          ctx.strokeStyle = 'rgba(192, 132, 252, 0.65)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = '#f5d0fe';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.label, 0, pillY + pillH / 2);
        }

        ctx.restore();
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.14;
        sw.alpha -= 0.032;
        if (sw.alpha <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(216, 180, 254, ${sw.alpha})`;
        ctx.lineWidth = sw.lineWidth;
        ctx.stroke();
      }

      for (let i = fragments.length - 1; i >= 0; i--) {
        const f = fragments[i];
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.06;
        f.vx *= 0.97;
        f.rot += f.vRot;
        f.alpha -= 0.022;

        if (f.alpha <= 0) {
          fragments.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.globalAlpha = Math.max(0, f.alpha);
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.moveTo(-f.size / 2, -f.size / 2);
        ctx.lineTo(f.size / 2, -f.size * 0.2);
        ctx.lineTo(f.size * 0.2, f.size / 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y += ft.vy;
        ft.alpha -= 0.017;

        if (ft.alpha <= 0) {
          floatingTexts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.alpha);
        ctx.textAlign = 'center';
        ctx.font = '800 13px Inter, sans-serif';
        ctx.fillStyle = '#f5d0fe';
        ctx.fillText(ft.text, ft.x, ft.y);

        ctx.font = '500 11px Inter, sans-serif';
        ctx.fillStyle = '#c084fc';
        ctx.fillText(ft.subtext, ft.x, ft.y + 15);
        ctx.restore();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;

        m.trail.push({ x: m.x, y: m.y });
        if (m.trail.length > 32) {
          m.trail.shift();
        }

        if (Math.random() > 0.2) {
          particles.push({
            x: m.x + (Math.random() - 0.5) * 8,
            y: m.y + (Math.random() - 0.5) * 8,
            vx: -m.vx * 0.14 + (Math.random() - 0.5) * 1.3,
            vy: -m.vy * 0.14 + (Math.random() - 0.5) * 1.3,
            size: 1.4 + Math.random() * 2.4,
            alpha: 0.95,
            decay: 0.032,
            color: Math.random() > 0.35 ? '#e879f9' : '#ffffff'
          });
        }

        if (m.trail.length > 1) {
          for (let t = 1; t < m.trail.length; t++) {
            const ratio = t / m.trail.length;
            ctx.beginPath();
            ctx.moveTo(m.trail[t - 1].x, m.trail[t - 1].y);
            ctx.lineTo(m.trail[t].x, m.trail[t].y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${ratio * 0.85})`;
            ctx.lineWidth = ratio * 13;
            ctx.lineCap = 'round';
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(m.trail[t - 1].x, m.trail[t - 1].y);
            ctx.lineTo(m.trail[t].x, m.trail[t].y);
            ctx.strokeStyle = `rgba(250, 245, 255, ${ratio * 0.78})`;
            ctx.lineWidth = ratio * 3.8;
            ctx.stroke();
          }
        }

        drawSteroidAmpoule(ctx, m, now);

        if (m.life > m.maxLife) {
          meteors.splice(i, 1);
        }
      }

      ctx.restore();
    }
    requestAnimationFrame(animate);
  }

  function updatePointerCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = clientX - rect.left;
    pointer.y = clientY - rect.top;
    pointer.normX = (pointer.x / width - 0.5) * 2;
    pointer.normY = (pointer.y / height - 0.5) * 2;

    let anyHovered = false;
    for (const node of fitnessNodes) {
      if (node.state !== 'active') {
        node.hovered = false;
        continue;
      }
      const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
      node.hovered = dist <= node.radius + 10;
      if (node.hovered) anyHovered = true;
    }
    canvas.style.cursor = anyHovered ? 'pointer' : 'default';
  }

  canvas.addEventListener('mousemove', (e) => {
    updatePointerCoords(e.clientX, e.clientY);
  });

  canvas.addEventListener('mouseleave', () => {
    pointer.normX = 0;
    pointer.normY = 0;
    fitnessNodes.forEach(n => (n.hovered = false));
  });

  canvas.addEventListener('click', (e) => {
    updatePointerCoords(e.clientX, e.clientY);
    for (const node of fitnessNodes) {
      if (node.state === 'active') {
        const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
        if (dist <= node.radius + 12) {
          popFitnessNode(node);
          break;
        }
      }
    }
  });

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      updatePointerCoords(touch.clientX, touch.clientY);
      for (const node of fitnessNodes) {
        if (node.state === 'active') {
          const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
          if (dist <= node.radius + 18) {
            popFitnessNode(node);
            break;
          }
        }
      }
    }
  }, { passive: true });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  requestAnimationFrame(animate);
})();

/* =========================================================================
3. ROTAS DO APLICATIVO (MONTE SEU TREINO)
   ========================================================================= */
const ROUTES = ['criar', 'treino', 'progressao', 'exercicios'];

function route() {
  const h = location.hash.slice(1);
  const intro = $('#intro'), app = $('#app');
  closeSheet(); closeProfile(); $('#ov-done')?.remove();

  if (!ROUTES.includes(h)) {
    if (intro) intro.hidden = false;
    if (app) app.hidden = true;
    hideFeedback();
    syncAuthUI();
    if (window.resizeIntroCanvas) requestAnimationFrame(window.resizeIntroCanvas);
    return;
  }

  if (!authSession || !authSession.loggedIn) setSession({ loggedIn: true, user: 'Atleta' });

  if (intro) intro.hidden = true;
  if (app) app.hidden = false;
  ROUTES.forEach(r => {
    const v = $('#v-' + r);
    if (!v) return;
    const on = r === h;
    if (on && v.hidden) {
      v.hidden = false;
      v.style.animation = 'none';
      v.offsetWidth;
      v.style.animation = '';
    } else if (!on) {
      v.hidden = true;
    }
  });
  $$('.tab').forEach(t => {
    if (t.dataset.tab === h) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  });
  renderProfile();
  window.scrollTo({ top: 0 });
  ({ criar: renderCriar, treino: renderTreino, progressao: renderProg, exercicios: renderExPage })[h]();
}
window.addEventListener('hashchange', route);

/* ================= BIBLIOTECA ================= */
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const libStates = {};
function libHTML(key, addable) {
  const st = libStates[key] || (libStates[key] = { q: '', g: 'Todos', lim: 60 });
  return `<div class="lib-ctl">
    <input class="inp" id="q-${key}" type="search" placeholder="Buscar exercício (ex.: supino, agachamento)" value="${esc(st.q)}" data-lib="${key}" data-act-in="libq" autocomplete="off">
    <div class="lib-g" role="group" aria-label="Filtrar por grupo">${['Todos', ...GROUPS].map(g => `<button class="gbtn" data-act="libg" data-lib="${key}" data-g="${g}" aria-pressed="${st.g === g}">${g}</button>`).join('')}</div>
  </div><div class="count num" id="cnt-${key}"></div><div class="lib-list" id="list-${key}" data-add="${addable ? 1 : 0}"></div>`;
}
function libList(key) {
  const st = libStates[key], box = $('#list-' + key); if (!box) return;
  const addable = box.dataset.add === '1';
  const q = norm(st.q.trim());
  const all = EXERCISES.filter(e => (st.g === 'Todos' || e.group === st.g) && (!q || norm(e.name + ' ' + e.equip + ' ' + e.group).includes(q)));
  const shown = all.slice(0, st.lim);
  const cntEl = $('#cnt-' + key);
  if (cntEl) cntEl.textContent = `${all.length} exercício${all.length === 1 ? '' : 's'}`;
  box.innerHTML = shown.map(e => `<div class="lrow"><div class="t"><button data-act="info" data-ex="${e.id}">${esc(e.name)}</button><div class="m">${e.group} · ${esc(e.equip)}</div></div>
    <button class="ib vid" data-act="info" data-ex="${e.id}" aria-label="Vídeo e informações: ${esc(e.name)}">${ico.video}<span>Vídeo</span></button>
    ${addable ? `<button class="ib add" data-act="add" data-ex="${e.id}" aria-label="Adicionar ${esc(e.name)} ao dia">${ico.plus}</button>` : ''}</div>`).join('')
    + (all.length > shown.length ? `<button class="btn" style="grid-column:1/-1" data-act="libmore" data-lib="${key}">Mostrar mais (${all.length - shown.length})</button>` : '')
    + (!all.length ? `<div class="empty" style="grid-column:1/-1">Nenhum exercício encontrado. Tente outro termo ou grupo.</div>` : '');
}
function renderExPage() {
  const v = $('#v-exercicios');
  if (!v) return;
  v.innerHTML = `<h1 class="h">Biblioteca de <em>exercícios</em></h1><p class="sub">Toque em um exercício para ver como se faz. Os espaços de vídeo estão prontos para receber os vídeos depois.</p><div class="sec">${libHTML('page', false)}</div>`;
  libList('page');
}
function openLib() {
  const m = $('#modals');
  if (!m) return;
  m.insertAdjacentHTML('beforeend', `<div class="ov" id="ov-lib" data-act="closeov"><div class="pnl" role="dialog" aria-modal="true" aria-label="Adicionar exercício">
    <div class="pnl-h"><h2>Adicionar ao ${esc(activeDay().name)}</h2><button class="ib" data-act="close" data-t="lib" aria-label="Fechar">${ico.x}</button></div>${libHTML('modal', true)}</div></div>`);
  libList('modal'); setTimeout(() => $('#q-modal') && $('#q-modal').focus({ preventScroll: true }), 50);
}
function openDetail(id) {
  const e = EXERCISES[id];
  const m = $('#modals');
  if (!e || !m) return;
  $('#ov-detail')?.remove();
  m.insertAdjacentHTML('beforeend', `<div class="ov top2" id="ov-detail" data-act="closeov"><div class="pnl" role="dialog" aria-modal="true" aria-label="${esc(e.name)}">
    <div class="pnl-h"><h2>${esc(e.name)}</h2><button class="ib" data-act="close" data-t="detail" aria-label="Fechar">${ico.x}</button></div>
    <div class="video" data-video-slot="${e.id}">${e.video ? `<video controls playsinline src="${esc(e.video)}"></video>` : `<div class="ph"><span class="p">${ico.play}</span>Vídeo em breve</div>`}</div>
    <div class="tags"><span class="pill">${e.group}</span><span class="pill">${esc(e.equip)}</span>${e.variantOf ? `<span class="pill">Variação de ${esc(e.variantOf)}</span>` : ''}</div>
    <p class="hint" style="margin-top:6px">Músculos: ${esc(GROUP_INFO[e.group])}</p>
    <h3 class="disp" style="font-size:22px;margin-top:18px">Como fazer</h3>
    <ol class="steps">${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    ${e.variantOf ? `<p class="hint" style="margin-top:12px">Mesma mecânica de ${esc(e.variantOf)}, adaptada ao equipamento ou ângulo indicado no nome.</p>` : ''}
    <div class="tipbox"><b>Dica:</b> ${esc(e.tip)}</div>
    <div class="bar"><button class="btn pri" data-act="add" data-ex="${e.id}">${ico.plus} Adicionar ao ${esc(activeDay().name)}</button></div></div></div>`);
}
function closeTop() { for (const id of ['detail', 'lib', 'done']) { const o = $('#ov-' + id); if (o) { o.remove(); return; } } }

/* ================= CRIAR ================= */
const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function renderCriar() {
  const v = $('#v-criar');
  if (!v) return;
  v.innerHTML = `<h1 class="h">Qual treino <em>hoje?</em></h1>
  <p class="sub">Escolha o músculo e depois selecione os exercícios.</p>
  <div class="sec"><div class="styles">${MUSCLES.map((m, i) => `<button class="style stg" style="--i:${i}" data-act="muscle" data-k="${m.k}" aria-haspopup="dialog">
      <span class="n">${m.k}</span><span class="d">${m.d}</span></button>`).join('')}</div></div>`;
}
function addToDay(exId, sets, reps) {
  const d = activeDay(); const e = EXERCISES[exId];
  const hy = e.group === 'Hyrox';
  sets = sets || (hy ? 1 : 3); reps = reps || (hy ? 'livre' : '10');
  d.items.push({ id: uid(), ex: exId, sets, reps, rows: Array.from({ length: sets }, () => ({ kg: '', reps: '', done: false })) });
  saveAll(); return e;
}

/* ================= ABA DE EXERCÍCIOS DO MÚSCULO ================= */
const sheet = { k: null, picked: new Set(), timer: 0, busy: false };
function sheetEl() {
  let el = $('#sheet');
  if (el) return el;
  $('#modals').insertAdjacentHTML('beforeend', `<div class="sh" id="sheet" inert><div class="sh-p" role="dialog" aria-modal="true" aria-labelledby="sh-t">
    <div class="pnl-h"><div><h2 id="sh-t"></h2><p class="hint" style="margin:6px 0 0">Selecione os exercícios que vai fazer. Dá pra misturar músculos.</p></div>
      <button class="ib" data-act="sh-close" aria-label="Fechar">${ico.x}</button></div>
    <div class="sh-chips" id="sh-chips"></div>
    <div class="sh-list" id="sh-list"></div>
    <div class="sh-foot"><button class="btn pri" id="sh-go" data-act="sh-go"></button></div></div></div>`);
  el = $('#sheet');
  el.offsetWidth;
  return el;
}
function sheetList() {
  const m = MUSCLES.find(x => x.k === sheet.k), inDay = new Set(activeDay().items.map(i => i.ex));
  $('#sh-t').textContent = m.k;
  $('#sh-chips').innerHTML = MUSCLES.map(x => `<button class="gbtn" data-act="sh-chip" data-k="${x.k}" aria-pressed="${x.k === m.k}">${x.k}</button>`).join('');
  const list = $('#sh-list');
  list.innerHTML = EXERCISES.filter(m.f).map((e, i) => {
    const has = inDay.has(e.id);
    return `<div class="pick stg${has ? ' has' : ''}" style="--i:${Math.min(i, 10)}">
      <button class="pick-b" data-act="pick" data-ex="${e.id}" ${has ? 'disabled' : `aria-pressed="${sheet.picked.has(e.id)}"`}>
        <span class="box">${ico.check}</span><span class="t"><b>${esc(e.name)}</b><small>${has ? 'Já está no seu treino' : esc(e.equip)}</small></span></button>
      <button class="ib vid" data-act="info" data-ex="${e.id}" aria-label="Vídeo e informações: ${esc(e.name)}">${ico.video}<span>Vídeo</span></button></div>`;
  }).join('');
  list.scrollTop = 0;
  sheetCount();
}
function sheetCount() {
  const b = $('#sh-go'), n = sheet.picked.size;
  b.disabled = !n;
  b.textContent = n ? `Começar treino (${n}) →` : 'Selecione um exercício';
}
function openSheet(k, x, y) {
  const el = sheetEl();
  clearTimeout(sheet.timer);
  if (sheet.k !== k || !el.classList.contains('on')) { sheet.k = k; sheetList(); }
  const p = $('.sh-p', el), r = p.getBoundingClientRect();
  p.style.setProperty('--ox', (x - r.left) + 'px'); p.style.setProperty('--oy', (y - r.top) + 'px');
  el.inert = false; el.classList.add('on');
  document.documentElement.style.overflow = 'hidden';
}
function closeSheet() {
  const el = $('#sheet'); if (!el) return;
  el.classList.remove('on'); el.inert = true;
  document.documentElement.style.overflow = '';
  clearTimeout(sheet.timer);
  sheet.timer = setTimeout(() => { sheet.picked.clear(); sheet.k = null; }, 400);
}
function arcTo(from, to) {
  if (reduced()) return;
  const d = document.createElement('i'); d.className = 'flyer';
  document.body.appendChild(d);
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
  const cx = (x0 + x1) / 2 + 90, cy = Math.min(y0, y1) - 90, f = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, u = 1 - t;
    f.push({ transform: `translate(${u * u * x0 + 2 * u * t * cx + t * t * x1 - 7}px,${u * u * y0 + 2 * u * t * cy + t * t * y1 - 7}px) scale(${1 - t * .5})` });
  }
  d.animate(f, { duration: 520, easing: 'cubic-bezier(.45,0,.3,1)' }).onfinish = () => {
    d.remove();
    to.animate([{ scale: '1 1' }, { scale: '1.09 .84', offset: .25 }, { scale: '.95 1.1', offset: .55 }, { scale: '1 1' }], { duration: 420, easing: 'ease-out' });
  };
}
function startPicked(btn) {
  if (sheet.busy || !sheet.picked.size) return;
  sheet.busy = true;
  const inDay = new Set(activeDay().items.map(i => i.ex));
  [...sheet.picked].forEach(id => { if (!inDay.has(id)) addToDay(id); });
  const go = () => { sheet.busy = false; closeSheet(); location.hash = '#treino'; };
  if (reduced()) return go();
  /* antecipação: recolhe antes de disparar */
  btn.animate([{ scale: '1' }, { scale: '.9 .86', offset: .4 }, { scale: '1.07 1.1', offset: .75 }, { scale: '1' }], { duration: 430, easing: 'ease-in-out' });
  setTimeout(go, 390);
}

/* ================= PERFIL ================= */
function renderProfile() {
  const box = $('#profile'); if (!box) return;
  const u = authSession || {}, name = u.user || 'Atleta', ini = esc([...name.trim()][0] || 'A').toUpperCase();
  const email = u.email || (/@/.test(name) ? name : '');
  box.innerHTML = `<button class="av" data-act="profile" aria-haspopup="true" aria-expanded="false" aria-label="Abrir perfil">${ini}</button>
    <div class="pop" id="pop" inert>
      <div class="pop-h"><span class="av big" aria-hidden="true">${ini}</span>
        <div class="pop-id"><b>${esc(name)}</b><span>${email ? esc(email) : 'Nenhum e-mail conectado'}</span></div></div>
      <div class="pop-row"><small>E-mail em uso</small><span>${email ? esc(email) : 'Você entrou sem e-mail'}</span></div>
      <div class="pop-row"><small>Treinos registrados</small><span class="num">${new Set(Object.values(logs).flatMap(a => (a || []).map(s => ddmm(s.t)))).size} dia(s)</span></div>
      <button class="btn pop-out" data-act="logout">${email ? 'Sair da conta' : 'Entrar com e-mail'}</button></div>`;
}
function toggleProfile(open) {
  const p = $('#pop'), b = $('#profile .av'); if (!p) return;
  open = open ?? !p.classList.contains('on');
  p.classList.toggle('on', open); p.inert = !open;
  b.setAttribute('aria-expanded', String(open));
}
function closeProfile() { if ($('#pop')?.classList.contains('on')) toggleProfile(false); }
document.addEventListener('pointerdown', e => { if (!e.target.closest('#profile')) closeProfile(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#modals .ov')) return closeTop();
  closeSheet(); closeProfile();
});

/* ================= TREINO ================= */
function lastLog(exId) { const a = logs[exId]; if (!a || !a.length) return null; const s = a[a.length - 1]; let best = null; s.sets.forEach(x => { if (!best || x.kg >= best.kg) best = x; }); return { t: s.t, best }; }
function renderTreino() {
  const v = $('#v-treino'), d = activeDay();
  if (!v || !d) return;
  purgeDone();
  v.innerHTML = `<h1 class="h">Meu <em>treino</em></h1><p class="sub">Marque cada série feita, anote a carga e salve. O gráfico de progressão usa esses registros.</p>
  ${done.length ? `<button class="donebtn" data-act="opendone"><span class="dc">${ico.check}</span><span class="dt"><b>Treinos feitos hoje</b><small>${done.length} treino${done.length > 1 ? 's' : ''} · some sozinho após 6 horas</small></span><span class="dgo" aria-hidden="true">→</span></button>` : ''}
  <div class="sec"><div class="days" role="group">${plan.days.map(x => `<button class="day" data-act="day" data-id="${x.id}" data-re="treino" aria-pressed="${x.id === plan.active}">${esc(x.name)}</button>`).join('')}</div>
  ${d.items.length ? `<div class="wk">${d.items.map(it => {
    const e = EXERCISES[it.ex], l = lastLog(e.id);
    return `<div class="wcard stg" style="--i:${Math.min(d.items.indexOf(it), 8)}" data-item="${it.id}"><div class="whead"><div><h3>${esc(e.name)}</h3><div class="hint">${e.group} · ${esc(e.equip)} · meta ${it.sets} × ${esc(it.reps)}</div>
      ${l ? `<div class="last num">Última vez: ${fmt(l.best.kg)} kg × ${esc(l.best.reps)} (${ddmm(l.t)})</div>` : ''}</div>
      <div class="wacts"><button class="ib vid" data-act="info" data-ex="${e.id}" aria-label="Vídeo e informações: ${esc(e.name)}">${ico.video}<span>Vídeo</span></button><button class="ib" data-act="rmex" data-item="${it.id}" aria-label="Remover ${esc(e.name)} do treino">${ico.x}</button></div></div>
      <div class="srow head"><span>#</span><span>Carga (kg)</span><span>Reps</span><span></span></div>
      ${it.rows.map((r, i) => `<div class="srow"><span class="sn num">${i + 1}</span>
        <input inputmode="decimal" data-f="kg" data-item="${it.id}" data-row="${i}" placeholder="${l ? fmt(l.best.kg) : '0'}" value="${esc(r.kg)}" aria-label="Carga da série ${i + 1}">
        <input inputmode="text" data-f="reps" data-item="${it.id}" data-row="${i}" placeholder="${esc(it.reps)}" value="${esc(r.reps)}" aria-label="Repetições da série ${i + 1}">
        <button class="ck" data-act="done" data-item="${it.id}" data-row="${i}" aria-pressed="${r.done}" aria-label="Série ${i + 1} feita">${ico.check}</button></div>`).join('')}
      <div class="wfoot"><button class="btn sm" data-act="addset" data-item="${it.id}">${ico.plus} Série</button><button class="btn sm ghost" data-act="rmset" data-item="${it.id}" ${it.rows.length < 2 ? 'disabled' : ''}>Remover série</button></div></div>`;
  }).join('')}</div>
    <div class="bar"><button class="btn pri" data-act="saveday">${ico.check} Salvar treino de hoje</button><a class="btn" href="#criar" style="text-decoration:none">${ico.plus} Adicionar exercícios</a></div>`
    : `<div class="empty">${done.length ? 'Treino concluído. Pode montar o próximo.' : `Seu ${esc(d.name)} está vazio.`}<div class="bar" style="justify-content:center"><a class="btn pri" href="#criar" style="text-decoration:none">Montar treino</a></div></div>`}</div>`;
}
function refreshTreino() { renderProfile(); renderTreino(); $$('#v-treino .stg').forEach(x => x.classList.remove('stg')); }
function saveDay() {
  const d = activeDay(), now = new Date().toISOString(), finished = [];
  d.items.forEach(it => {
    const sets = it.rows.filter(r => r.done).map(r => ({ kg: num(r.kg) ?? 0, reps: r.reps !== '' ? r.reps : it.reps }));
    if (sets.length) {
      (logs[it.ex] = logs[it.ex] || []).push({ t: now, sets });
      finished.push({ id: it.id, name: EXERCISES[it.ex].name, sets });
    }
  });
  if (!finished.length) { toast('Marque ao menos uma série como feita.'); return; }
  const ids = new Set(finished.map(x => x.id));
  d.items = d.items.filter(it => !ids.has(it.id));
  done.unshift({ id: uid(), t: Date.now(), items: finished });
  saveAll();
  toast(`Treino concluído: ${finished.length} exercício${finished.length > 1 ? 's' : ''}`);
  const b = $('[data-act=saveday]');
  if (b) { b.disabled = true; const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 18); }
  setTimeout(() => { refreshTreino(); window.scrollTo({ top: 0, behavior: 'smooth' }); }, 450);
}
function openDone() {
  purgeDone();
  $('#ov-done')?.remove();
  if (!done.length) { refreshTreino(); return; }
  const left = t => { const m = Math.max(1, Math.ceil((t + DONE_TTL - Date.now()) / 6e4)); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}min` : `${m}min`; };
  const hm = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  $('#modals').insertAdjacentHTML('beforeend', `<div class="ov" id="ov-done" data-act="closeov"><div class="pnl" role="dialog" aria-modal="true" aria-label="Treinos feitos hoje">
    <div class="pnl-h"><h2>Treinos feitos hoje</h2><button class="ib" data-act="close" aria-label="Fechar">${ico.x}</button></div>
    <div class="dlist">${done.map((w, i) => `<div class="dcard stg" style="--i:${i}">
      <div class="dhead"><b class="num">Concluído às ${hm(w.t)}</b><span class="pill num">some em ${left(w.t)}</span></div>
      ${w.items.map(x => `<div class="dex"><span>${esc(x.name)}</span><small class="num">${x.sets.map(z => `${fmt(z.kg)} kg × ${esc(z.reps)}`).join(' · ')}</small></div>`).join('')}</div>`).join('')}</div>
    <p class="hint" style="margin-top:14px">Depois de 6 horas o treino sai desta lista. As cargas continuam salvas na Progressão.</p></div></div>`);
}
setInterval(() => {
  if (purgeDone() && location.hash === '#treino') { $('#ov-done')?.remove(); refreshTreino(); }
}, 30000);

/* ================= PROGRESSÃO ================= */
let prog = { ex: null, metric: 'kg' };
const METRICS = { kg: { label: 'Carga máxima', unit: 'kg' }, vol: { label: 'Volume', unit: 'kg·reps' }, reps: { label: 'Reps máximas', unit: 'reps' } };
function sampleLogs() {
  const loads = [40, 42.5, 45, 45, 47.5, 50, 50, 52.5]; const out = [];
  loads.forEach((kg, i) => {
    const t = new Date(Date.now() - (loads.length - 1 - i) * 7 * 864e5).toISOString();
    out.push({ t, sets: [{ kg, reps: '8' }, { kg, reps: '8' }, { kg: i % 2 ? kg : kg - 2.5, reps: i % 2 ? '7' : '8' }] });
  });
  return out;
}
function series(sessions, metric) {
  return sessions.map(s => {
    let v = null;
    if (metric === 'kg') v = Math.max(...s.sets.map(x => x.kg));
    else if (metric === 'vol') v = s.sets.reduce((a, x) => a + x.kg * (num(x.reps) || 0), 0);
    else v = Math.max(...s.sets.map(x => num(x.reps) || 0));
    return { t: s.t, v, sets: s.sets };
  }).filter(p => isFinite(p.v));
}
function renderProg() {
  const v = $('#v-progressao');
  if (!v) return;
  const logged = Object.keys(logs).filter(k => logs[k] && logs[k].length).map(Number);
  const sample = !logged.length;
  if (prog.ex === null || (!sample && !logged.includes(prog.ex))) prog.ex = sample ? BY_NAME.get('Supino reto com barra').id : logged[0];
  v.innerHTML = `<h1 class="h"><em>Progressão</em> de cargas</h1><p class="sub">Acompanhe como a carga, o volume e as repetições evoluem a cada treino salvo.</p>
  <div class="sec pgrid"><div class="card">
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;justify-content:space-between">
      <div class="field" style="flex:1;min-width:200px"><label for="pex">Exercício</label>
      <select class="inp" id="pex">${(sample ? [prog.ex] : logged).map(id => `<option value="${id}" ${id === prog.ex ? 'selected' : ''}>${esc(EXERCISES[id].name)}</option>`).join('')}</select></div>
      <div class="seg" role="group" aria-label="Métrica">${Object.entries(METRICS).map(([k, m]) => `<button data-act="metric" data-m="${k}" aria-pressed="${prog.metric === k}">${m.label}</button>`).join('')}</div></div>
    ${sample ? '<p class="hint" style="margin-top:12px"><span class="example" style="margin:0 8px 0 0">Exemplo</span>Seus dados aparecem aqui depois do primeiro treino salvo.</p>' : ''}
    <div class="chartbox" id="chart"></div><div class="stats" id="stats"></div></div>
  <div style="display:grid;gap:14px;align-content:start">
    <div class="card"><h3>Anotar carga</h3><p class="note">Registre uma série sem precisar abrir o treino.</p>
      <div class="field"><label for="qex">Exercício</label><input class="inp" id="qex" list="exlist" placeholder="Digite para buscar" autocomplete="off"></div>
      <datalist id="exlist">${EXERCISES.map(e => `<option value="${esc(e.name)}"></option>`).join('')}</datalist>
      <div class="qrow"><div class="field"><label for="qkg">Carga (kg)</label><input class="inp" id="qkg" inputmode="decimal" placeholder="50"></div><div class="field"><label for="qreps">Reps</label><input class="inp" id="qreps" inputmode="numeric" placeholder="10"></div></div>
      <div class="bar"><button class="btn pri" data-act="quicklog">${ico.plus} Anotar</button></div></div>
    <div class="card"><h3>Histórico</h3><ul class="hist" id="hist"></ul></div></div></div>`;
  drawProg(true);
}
function drawProg(animate) {
  const sample = !Object.keys(logs).some(k => logs[k] && logs[k].length);
  const sessions = sample ? sampleLogs() : (logs[prog.ex] || []);
  const pts = series(sessions, prog.metric), m = METRICS[prog.metric];
  const box = $('#chart'); if (!box) return;
  if (!pts.length) { box.innerHTML = '<div class="empty">Sem dados para esta métrica.</div>'; $('#stats').innerHTML = ''; return; }
  drawChart(box, pts, m.unit, animate);
  const first = pts[0].v, last = pts[pts.length - 1].v, best = Math.max(...pts.map(p => p.v)), pct = first ? ((last - first) / first * 100) : 0;
  $('#stats').innerHTML = `<div class="stat"><div class="k">Atual</div><div class="v num">${fmt(last)}</div></div><div class="stat"><div class="k">Melhor</div><div class="v num">${fmt(best)}</div></div>
    <div class="stat"><div class="k">Evolução</div><div class="v num ${pct > 0 ? 'up' : ''}">${pct > 0 ? '+' : ''}${fmt(pct)}%</div></div><div class="stat"><div class="k">Sessões</div><div class="v num">${pts.length}</div></div>`;
  $('#hist').innerHTML = [...sessions].reverse().slice(0, 8).map(s => `<li><span class="num">${ddmm(s.t)}</span><span class="num">${s.sets.map(x => `${fmt(x.kg)}×${esc(x.reps)}`).join(', ')}</span></li>`).join('');
}
function niceStep(r) { const p = Math.pow(10, Math.floor(Math.log10(r))), f = r / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
function drawChart(box, pts, unit, animate) {
  const W = Math.max(280, box.clientWidth), H = W < 520 ? 250 : 320, m = { l: 46, r: 22, t: 26, b: 34 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
  let lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v));
  if (lo === hi) { lo = Math.max(0, lo - 2); hi = hi + 2; }
  const step = niceStep((hi - lo) / 4), y0 = Math.floor(lo / step) * step, y1 = Math.ceil(hi / step) * step;
  const X = i => m.l + (pts.length === 1 ? iw / 2 : i * iw / (pts.length - 1)), Y = v => m.t + ih - (v - y0) / (y1 - y0) * ih;
  let ticks = ''; for (let v = y0; v <= y1 + 1e-9; v += step) { ticks += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#292335" stroke-width="1"/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end" fill="#9a92ad" font-size="11" font-family="Inter">${fmt(v)}</text>`; }
  const every = Math.max(1, Math.ceil(pts.length / Math.floor(iw / 58)));
  let xl = ''; pts.forEach((p, i) => { if (i % every === 0 || i === pts.length - 1) xl += `<text x="${X(i)}" y="${H - 10}" text-anchor="middle" fill="#9a92ad" font-size="11" font-family="Inter">${ddmm(p.t)}</text>`; });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' ');
  const area = `${line} L${X(pts.length - 1).toFixed(1)} ${m.t + ih} L${X(0).toFixed(1)} ${m.t + ih} Z`;
  const L = pts.length - 1;
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de progressão: ${pts.length} sessões, de ${fmt(pts[0].v)} a ${fmt(pts[L].v)} ${unit}">
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c3aed" stop-opacity=".45"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></linearGradient></defs>
    ${ticks}${xl}
    <path d="${area}" fill="url(#ag)" ${animate ? 'style="animation:fade .9s ease .5s both"' : ''}/>
    <path d="${line}" fill="none" stroke="#a78bfa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" pathLength="1" ${animate ? 'stroke-dasharray="1" stroke-dashoffset="1" style="animation:draw 1.1s ease forwards"' : ''}/>
    ${pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.v)}" r="${i === L ? 0 : 3.5}" fill="#13111b" stroke="#a78bfa" stroke-width="2"/>`).join('')}
    <circle cx="${X(L)}" cy="${Y(pts[L].v)}" r="11" fill="#7c3aed" opacity=".25"/><circle cx="${X(L)}" cy="${Y(pts[L].v)}" r="5.5" fill="#a78bfa"/>
    <text x="${Math.min(X(L), W - m.r - 4)}" y="${Y(pts[L].v) - 16}" text-anchor="end" fill="#f4f2fa" font-size="13" font-weight="700" font-family="Inter">${fmt(pts[L].v)} ${unit}</text>
    <line id="cur" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" stroke="#a78bfa" stroke-dasharray="3 4" opacity="0"/>
    <rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent" id="hit" style="touch-action:pan-y"/></svg><div class="tip" id="tip"></div>`;
  if (!$('#drawcss')) { const s = document.createElement('style'); s.id = 'drawcss'; s.textContent = '@keyframes draw{to{stroke-dashoffset:0}}'; document.head.appendChild(s); }
  const tip = $('#tip', box), cur = $('#cur', box), svg = $('svg', box), hit = $('#hit', box);
  const move = e => {
    const r = svg.getBoundingClientRect(), sc = W / r.width, x = (e.clientX - r.left) * sc;
    let bi = 0, bd = 1e9; pts.forEach((p, i) => { const d = Math.abs(X(i) - x); if (d < bd) { bd = d; bi = i; } });
    const p = pts[bi]; cur.setAttribute('x1', X(bi)); cur.setAttribute('x2', X(bi)); cur.setAttribute('opacity', '1');
    tip.innerHTML = `<b class="num">${fmt(p.v)} ${unit}</b><span class="num">${ddmm(p.t)} · ${p.sets.map(s => fmt(s.kg) + '×' + s.reps).join(', ')}</span>`;
    tip.style.left = Math.min(Math.max(X(bi) / sc, 70), r.width - 70) + 'px'; tip.style.top = (Y(p.v) / sc) + 'px'; tip.classList.add('on');
  };
  hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
  hit.addEventListener('pointerleave', () => { tip.classList.remove('on'); cur.setAttribute('opacity', '0'); });
}
let rzT; window.addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { if (location.hash === '#progressao') drawProg(false); }, 120); });

/* ================= EVENTOS GLOBAIS ================= */
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-act]');
  if (!target) return;

  const act = target.dataset.act;

  if (act === 'muscle') {
    const r = target.getBoundingClientRect();
    openSheet(target.dataset.k, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  } else if (act === 'sh-chip') {
    sheet.k = target.dataset.k; sheetList();
  } else if (act === 'pick') {
    const id = Number(target.dataset.ex), on = !sheet.picked.has(id);
    on ? sheet.picked.add(id) : sheet.picked.delete(id);
    target.setAttribute('aria-pressed', String(on));
    sheetCount();
    if (on) arcTo($('.box', target), $('#sh-go'));
  } else if (act === 'sh-go') {
    startPicked(target);
  } else if (act === 'sh-close') {
    closeSheet();
  } else if (act === 'profile') {
    toggleProfile();
  } else if (act === 'logout') {
    logoutSession();
    location.hash = '';
  } else if (act === 'rmex') {
    const d = activeDay(), card = target.closest('.wcard'), id = target.dataset.item;
    if (card.classList.contains('out')) return;
    card.classList.add('out');
    setTimeout(() => { d.items = d.items.filter(x => x.id !== id); saveAll(); refreshTreino(); }, reduced() ? 0 : 260);
  } else if (act === 'openlib') {
    openLib();
  } else if (act === 'info') {
    openDetail(Number(target.dataset.ex));
  } else if (act === 'add') {
    const ex = addToDay(Number(target.dataset.ex), Number(target.dataset.sets) || 3, target.dataset.reps || '10');
    toast(`${ex.name} adicionado ao ${activeDay().name}`);
    if ($('#sheet')?.classList.contains('on')) { sheet.picked.delete(Number(target.dataset.ex)); sheetList(); }
    if (location.hash === '#treino') refreshTreino();
  } else if (act === 'day') {
    plan.active = target.dataset.id;
    saveAll();
    if (target.dataset.re === 'treino') renderTreino();
  } else if (act === 'done') {
    const it = activeDay().items.find(x => x.id === target.dataset.item);
    const row = it && it.rows[Number(target.dataset.row)];
    if (row) {
      row.done = !row.done;
      saveAll();
      target.setAttribute('aria-pressed', String(row.done));
    }
  } else if (act === 'addset') {
    const it = activeDay().items.find(x => x.id === target.dataset.item);
    if (it) {
      it.rows.push({ kg: '', reps: '', done: false });
      it.sets = it.rows.length;
      saveAll();
      refreshTreino();
    }
  } else if (act === 'rmset') {
    const it = activeDay().items.find(x => x.id === target.dataset.item);
    if (it && it.rows.length > 1) {
      it.rows.pop();
      it.sets = it.rows.length;
      saveAll();
      refreshTreino();
    }
  } else if (act === 'opendone') {
    openDone();
  } else if (act === 'saveday') {
    saveDay();
  } else if (act === 'metric') {
    prog.metric = target.dataset.m;
    drawProg(false);
    $$('[data-act="metric"]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.m === prog.metric)));
  } else if (act === 'quicklog') {
    const nameVal = ($('#qex')?.value || '').trim();
    const ex = BY_NAME.get(nameVal) || EXERCISES.find(x => norm(x.name) === norm(nameVal));
    const kgVal = num($('#qkg')?.value);
    const repsVal = ($('#qreps')?.value || '').trim();
    if (!ex || kgVal === null || !repsVal) {
      toast('Preencha exercício, carga e repetições.');
      return;
    }
    (logs[ex.id] = logs[ex.id] || []).push({
      t: new Date().toISOString(),
      sets: [{ kg: kgVal, reps: repsVal }]
    });
    prog.ex = ex.id;
    saveAll();
    toast(`Anotado: ${ex.name}`);
    renderProg();
  } else if (act === 'libg') {
    const key = target.dataset.lib;
    if (libStates[key]) {
      libStates[key].g = target.dataset.g;
      libList(key);
    }
  } else if (act === 'libmore') {
    const key = target.dataset.lib;
    if (libStates[key]) {
      libStates[key].lim += 60;
      libList(key);
    }
  } else if (act === 'close') {
    closeTop();
  } else if (act === 'closeov') {
    if (e.target === target) closeTop();
  }
});

document.addEventListener('input', (e) => {
  const inp = e.target;
  if (inp.dataset.actIn === 'libq') {
    const key = inp.dataset.lib;
    if (libStates[key]) {
      libStates[key].q = inp.value;
      libList(key);
    }
  } else if (inp.dataset.f && inp.dataset.item) {
    const it = activeDay().items.find(x => x.id === inp.dataset.item);
    const row = it && it.rows[Number(inp.dataset.row)];
    if (row) {
      row[inp.dataset.f] = inp.value;
      saveAll();
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target && e.target.id === 'pex') {
    prog.ex = Number(e.target.value);
    drawProg(true);
  }
});

route();
/* ================= GATINHO DE FUNDO (só na tela "Qual treino hoje?") ================= */
(function catBackground() {
  const box = document.createElement('div');
  box.id = 'cat'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<video muted loop playsinline preload="none" poster="gato.jpg" src="gato.mp4"></video>';
  $('#app').prepend(box);
  const v = $('video', box);
  v.muted = true;
  const sync = () => {
    const on = location.hash === '#criar';
    document.documentElement.classList.toggle('cat-on', on);
    if (on && !document.hidden && !reduced()) v.play().catch(() => { });
    else v.pause();
  };
  window.addEventListener('hashchange', sync);
  document.addEventListener('visibilitychange', sync);
  /* se o navegador bloquear o autoplay, começa no primeiro toque */
  document.addEventListener('pointerdown', () => { if (v.paused) sync(); }, { passive: true });
  sync();
})();
