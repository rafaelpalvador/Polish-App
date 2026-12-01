/* Formas muito comuns que mudam muito (verbos irregulares, pronomes, preposições).
   Usado quando você toca numa palavra de uma frase: forma → [forma de dicionário, significado, explicação]. */
window.TW_FORMS = {
  // być (ser/estar)
  'jestem': ['być', 'sou / estou', 'eu'], 'jesteś': ['być', 'és / estás', 'você (tu)'], 'jest': ['być', 'é / está; há', 'ele, ela, isso'],
  'jesteśmy': ['być', 'somos / estamos', 'nós'], 'jesteście': ['być', 'sois / estais', 'vocês'], 'są': ['być', 'são / estão', 'eles, elas'],
  'byłem': ['być', 'fui / estive', 'eu (homem), passado'], 'byłam': ['być', 'fui / estive', 'eu (mulher), passado'], 'był': ['być', 'foi / esteve', 'ele, passado'],
  'była': ['być', 'foi / esteve', 'ela, passado'], 'było': ['być', 'foi / estava; havia', 'isso, passado'], 'byli': ['być', 'foram / estiveram', 'eles, passado'],
  'byłeś': ['być', 'foste / estiveste', 'você (homem), passado'], 'byłaś': ['być', 'foste / estiveste', 'você (mulher), passado'], 'będzie': ['być', 'será / estará; vai haver', 'futuro'],
  'będę': ['być', 'serei / estarei', 'eu, futuro'], 'bądź': ['być', 'seja / esteja', 'ordem'],
  // mieć (ter)
  'mam': ['mieć', 'tenho', 'eu'], 'masz': ['mieć', 'tens / você tem', 'você (tu)'], 'ma': ['mieć', 'tem', 'ele, ela'], 'mamy': ['mieć', 'temos', 'nós'],
  'macie': ['mieć', 'vocês têm', 'vocês'], 'mają': ['mieć', 'têm', 'eles, elas'], 'miałem': ['mieć', 'tive / tinha', 'eu (homem), passado'], 'miałam': ['mieć', 'tive / tinha', 'eu (mulher), passado'],
  // iść, jechać, chcieć, móc, wiedzieć, musieć
  'idę': ['iść', 'vou (a pé)', 'eu'], 'idziesz': ['iść', 'vais (a pé)', 'você'], 'idzie': ['iść', 'vai (a pé)', 'ele, ela'], 'idziemy': ['iść', 'vamos (a pé)', 'nós'],
  'jadę': ['jechać', 'vou (de veículo)', 'eu'], 'jedziesz': ['jechać', 'vais (de veículo)', 'você'], 'jedzie': ['jechać', 'vai (de veículo)', 'ele, ela'], 'jedziemy': ['jechać', 'vamos (de veículo)', 'nós'],
  'chcę': ['chcieć', 'quero', 'eu'], 'chcesz': ['chcieć', 'queres / você quer', 'você'], 'chce': ['chcieć', 'quer', 'ele, ela'], 'chcemy': ['chcieć', 'queremos', 'nós'],
  'mogę': ['móc', 'posso', 'eu'], 'możesz': ['móc', 'podes / você pode', 'você'], 'może': ['móc', 'pode; talvez', 'ele, ela'], 'możemy': ['móc', 'podemos', 'nós'],
  'wiem': ['wiedzieć', 'sei', 'eu'], 'wiesz': ['wiedzieć', 'sabes / você sabe', 'você'], 'wie': ['wiedzieć', 'sabe', 'ele, ela'],
  'muszę': ['musieć', 'preciso / tenho que', 'eu'], 'musisz': ['musieć', 'precisas / você tem que', 'você'], 'musi': ['musieć', 'precisa / tem que', 'ele, ela'],
  'jem': ['jeść', 'como', 'eu'], 'jesz': ['jeść', 'comes / você come', 'você'], 'je': ['jeść', 'come; os/as (objeto)', 'ele, ela'],
  'lubię': ['lubić', 'gosto', 'eu'], 'lubisz': ['lubić', 'gostas / você gosta', 'você'], 'lubi': ['lubić', 'gosta', 'ele, ela'],
  // pronomes
  'ja': ['ja', 'eu', ''], 'ty': ['ty', 'tu / você', ''], 'on': ['on', 'ele', ''], 'ona': ['ona', 'ela', ''], 'ono': ['ono', 'ele/ela (neutro)', ''],
  'my': ['my', 'nós', ''], 'wy': ['wy', 'vocês', ''], 'oni': ['oni', 'eles (grupo com homem)', ''], 'one': ['one', 'elas', ''],
  'mnie': ['ja', 'me / mim', 'eu, em outro caso'], 'mi': ['ja', 'me / para mim', 'eu, dativo'], 'mną': ['ja', 'mim (comigo…)', 'eu, instrumental'],
  'cię': ['ty', 'te / você (objeto)', 'você, em outro caso'], 'ciebie': ['ty', 'ti / você (objeto)', 'você, em outro caso'], 'ci': ['ty', 'te / para você', 'você, dativo'], 'tobą': ['ty', 'ti (contigo…)', 'você, instrumental'],
  'go': ['on', 'o (ele, objeto)', 'ele, em outro caso'], 'jego': ['on', 'dele / o', 'ele, genitivo'], 'mu': ['on', 'lhe / para ele', 'ele, dativo'], 'niego': ['on', 'ele (depois de preposição)', ''],
  'ją': ['ona', 'a (ela, objeto)', 'ela, acusativo'], 'jej': ['ona', 'dela / lhe', 'ela'], 'nią': ['ona', 'ela (depois de preposição)', ''],
  'nas': ['my', 'nos / nós', 'nós, em outro caso'], 'nam': ['my', 'nos / para nós', 'nós, dativo'], 'was': ['wy', 'vos / vocês', 'vocês, em outro caso'], 'wam': ['wy', 'vos / para vocês', 'vocês, dativo'],
  'ich': ['oni', 'deles / os', 'eles, genitivo'], 'im': ['oni', 'lhes / para eles', 'eles, dativo'], 'nich': ['oni', 'eles (depois de preposição)', ''],
  'się': ['się', 'se / me / te (reflexivo)', 'como o "se" de "chamar-se"'], 'sobie': ['się', 'si mesmo; para si', ''],
  'mój': ['mój', 'meu', 'masculino'], 'moja': ['mój', 'minha', 'feminino'], 'moje': ['mój', 'meu / minha / meus', 'neutro ou plural'], 'mojego': ['mój', 'meu', 'outro caso'], 'mojej': ['mój', 'minha', 'outro caso'],
  'twój': ['twój', 'teu / seu', 'masculino'], 'twoja': ['twój', 'tua / sua', 'feminino'], 'twoje': ['twój', 'teu / tua / seus', 'neutro ou plural'],
  'nasz': ['nasz', 'nosso', ''], 'nasza': ['nasz', 'nossa', ''], 'nasze': ['nasz', 'nosso(s) / nossa(s)', ''], 'wasz': ['wasz', 'vosso / de vocês', ''], 'swój': ['swój', 'seu próprio', ''], 'swoją': ['swój', 'sua própria', ''],
  'ten': ['ten', 'este / esse', 'masculino'], 'ta': ['ten', 'esta / essa', 'feminino'], 'to': ['to', 'isto / isso; é', ''], 'te': ['ten', 'estes / estas', 'plural'], 'ci': ['ten', 'estes (homens); te', ''],
  'tego': ['ten', 'deste / disso', 'outro caso'], 'tej': ['ten', 'desta', 'outro caso'], 'tym': ['ten', 'neste / nisso', 'outro caso'], 'tę': ['ten', 'esta (objeto)', 'acusativo'], 'tu': ['tu', 'aqui', ''], 'tam': ['tam', 'lá / ali', ''],
  // palavras de ligação e preposições
  'i': ['i', 'e', ''], 'a': ['a', 'e / mas (contraste)', ''], 'ale': ['ale', 'mas', ''], 'albo': ['albo', 'ou', ''], 'lub': ['lub', 'ou', ''], 'czy': ['czy', 'será que / ou (pergunta)', 'marca de pergunta'],
  'że': ['że', 'que', ''], 'bo': ['bo', 'porque (informal)', ''], 'więc': ['więc', 'então / portanto', ''], 'też': ['też', 'também', ''], 'także': ['także', 'também', ''], 'tylko': ['tylko', 'só / apenas', ''],
  'nie': ['nie', 'não', ''], 'tak': ['tak', 'sim; assim', ''], 'już': ['już', 'já', ''], 'jeszcze': ['jeszcze', 'ainda', ''], 'bardzo': ['bardzo', 'muito', ''], 'też': ['też', 'também', ''],
  'w': ['w', 'em / no / na', 'preposição'], 'we': ['w', 'em (antes de som difícil)', 'preposição'], 'z': ['z', 'de / com', 'preposição'], 'ze': ['z', 'de / com', 'preposição'], 'na': ['na', 'em cima de / em / para', 'preposição'],
  'do': ['do', 'para / até', 'preposição'], 'od': ['od', 'de / desde', 'preposição'], 'o': ['o', 'sobre / às (horas)', 'preposição'], 'po': ['po', 'depois de / por / em (língua)', 'preposição'], 'u': ['u', 'na casa de / com', 'preposição'],
  'za': ['za', 'atrás de / por / daqui a; demais', 'preposição'], 'przez': ['przez', 'através de / por', 'preposição'], 'dla': ['dla', 'para', 'preposição'], 'bez': ['bez', 'sem', 'preposição'], 'przy': ['przy', 'perto de / junto a', 'preposição'],
  'przed': ['przed', 'antes de / em frente de', 'preposição'], 'nad': ['nad', 'sobre / à beira de', 'preposição'], 'pod': ['pod', 'debaixo de', 'preposição'], 'obok': ['obok', 'ao lado de', 'preposição'], 'między': ['między', 'entre', 'preposição'],
  'co': ['co', 'o que', ''], 'kto': ['kto', 'quem', ''], 'jak': ['jak', 'como', ''], 'gdzie': ['gdzie', 'onde', ''], 'kiedy': ['kiedy', 'quando', ''], 'dlaczego': ['dlaczego', 'por quê', ''], 'ile': ['ile', 'quanto(s)', ''],
  'który': ['który', 'qual / que', ''], 'która': ['który', 'qual / que', 'feminino'], 'które': ['który', 'quais / que', ''], 'jaki': ['jaki', 'qual / como (tipo)', ''], 'jaka': ['jaki', 'qual / como (tipo)', 'feminino'],
  'pan': ['pan', 'o senhor', ''], 'pani': ['pani', 'a senhora', ''], 'państwo': ['państwo', 'os senhores; país', ''], 'proszę': ['prosić', 'por favor; aqui está', ''], 'dziękuję': ['dziękować', 'obrigado', ''],
};
