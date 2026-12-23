/** 193 stati membri ONU + Città del Vaticano + Palestina = 195, per continente e macro-regione.
 *  Formato: "codice ISO numerico:nome:livello difesa 1-10[:lat:lon]" (coordinate solo se assente dalla mappa). */
export type Continent = 'Europa' | 'Africa' | 'Asia' | 'Nord America' | 'Sud America' | 'Oceania';
export interface Country {
  id: string;
  name: string;
  region: string;
  continent: Continent;
  level: number;
  defense: number;
  reward: number;
  ll?: [number, number];
}

const RAW: Record<Continent, Record<string, string>> = {
  Europa: {
    'Europa meridionale': '380:Italia:6,724:Spagna:6,620:Portogallo:4,300:Grecia:4,470:Malta:1,674:San Marino:1,336:Città del Vaticano:1,020:Andorra:1',
    'Balcani': '008:Albania:2,070:Bosnia ed Erzegovina:2,191:Croazia:3,499:Montenegro:1,807:Macedonia del Nord:2,688:Serbia:4,705:Slovenia:2,100:Bulgaria:3',
    'Europa occidentale': '250:Francia:8,056:Belgio:4,528:Paesi Bassi:5,442:Lussemburgo:1,492:Monaco:1,826:Regno Unito:8,372:Irlanda:3',
    'Europa centrale': '276:Germania:8,040:Austria:4,756:Svizzera:5,438:Liechtenstein:1,616:Polonia:6,203:Repubblica Ceca:4,703:Slovacchia:3,348:Ungheria:3',
    'Europa settentrionale': '208:Danimarca:4,578:Norvegia:5,752:Svezia:5,246:Finlandia:5,352:Islanda:2,233:Estonia:2,428:Lettonia:2,440:Lituania:2',
    'Europa orientale': '643:Russia:10,804:Ucraina:7,112:Bielorussia:4,498:Moldavia:2,642:Romania:4',
  },
  Africa: {
    'Nord Africa': '504:Marocco:4,012:Algeria:5,788:Tunisia:3,434:Libia:3,818:Egitto:6,729:Sudan:3',
    'Africa occidentale': '566:Nigeria:5,288:Ghana:3,384:Costa d\'Avorio:3,686:Senegal:2,466:Mali:2,854:Burkina Faso:2,562:Niger:2,204:Benin:2,768:Togo:1,324:Guinea:2,624:Guinea-Bissau:1,694:Sierra Leone:1,430:Liberia:1,270:Gambia:1,478:Mauritania:2,132:Capo Verde:1',
    'Africa centrale': '120:Camerun:3,148:Ciad:3,140:Repubblica Centrafricana:2,178:Congo:2,180:RD del Congo:4,266:Gabon:2,226:Guinea Equatoriale:1,678:São Tomé e Príncipe:1',
    'Africa orientale': '231:Etiopia:5,404:Kenya:4,834:Tanzania:3,800:Uganda:3,646:Ruanda:3,108:Burundi:1,706:Somalia:2,262:Gibuti:1,232:Eritrea:2,728:Sudan del Sud:2',
    'Africa australe': '710:Sudafrica:6,024:Angola:4,516:Namibia:2,072:Botswana:2,716:Zimbabwe:3,894:Zambia:3,508:Mozambico:3,454:Malawi:2,426:Lesotho:1,748:Eswatini:1',
    'Oceano Indiano': '450:Madagascar:2,480:Mauritius:1,690:Seychelles:1,174:Comore:1',
  },
  Asia: {
    'Asia minore': '792:Turchia:7,196:Cipro:2',
    'Caucaso': '268:Georgia:3,051:Armenia:3,031:Azerbaigian:4',
    'Medio Oriente': '682:Arabia Saudita:7,364:Iran:7,368:Iraq:5,760:Siria:4,376:Israele:7,275:Palestina:2,400:Giordania:3,422:Libano:3,887:Yemen:3,512:Oman:3,784:Emirati Arabi Uniti:5,634:Qatar:3,048:Bahrein:2,414:Kuwait:3',
    'Asia centrale': '398:Kazakistan:5,860:Uzbekistan:4,795:Turkmenistan:3,417:Kirghizistan:2,762:Tagikistan:2,004:Afghanistan:4',
    'Asia meridionale': '356:India:9,586:Pakistan:7,050:Bangladesh:4,144:Sri Lanka:3,524:Nepal:2,064:Bhutan:1,462:Maldive:1',
    'Asia orientale': '156:Cina:10,392:Giappone:8,410:Corea del Sud:8,408:Corea del Nord:7,496:Mongolia:2',
    'Sud-est asiatico': '360:Indonesia:6,764:Thailandia:5,704:Vietnam:6,608:Filippine:4,458:Malaysia:4,702:Singapore:5,104:Myanmar:4,116:Cambogia:2,418:Laos:2,096:Brunei:1,626:Timor Est:1',
  },
  'Nord America': {
    'America settentrionale': '840:Stati Uniti:10,124:Canada:7,484:Messico:6',
    'America centrale': '320:Guatemala:2,084:Belize:1,340:Honduras:2,222:El Salvador:2,558:Nicaragua:2,188:Costa Rica:2,591:Panama:2',
    'Caraibi': '192:Cuba:4,388:Giamaica:2,332:Haiti:2,214:Repubblica Dominicana:3,044:Bahamas:1,052:Barbados:1,780:Trinidad e Tobago:2,028:Antigua e Barbuda:1,212:Dominica:1,308:Grenada:1,659:Saint Kitts e Nevis:1,662:Santa Lucia:1,670:Saint Vincent e Grenadine:1',
  },
  'Sud America': {
    'Regione andina': '170:Colombia:5,862:Venezuela:5,218:Ecuador:3,604:Perù:4,068:Bolivia:3',
    'Cono Sud': '032:Argentina:6,152:Cile:5,858:Uruguay:2,600:Paraguay:3',
    'Brasile e Guiane': '076:Brasile:8,328:Guyana:1,740:Suriname:1',
  },
  Oceania: {
    'Australasia': '036:Australia:7,554:Nuova Zelanda:4',
    'Melanesia': '598:Papua Nuova Guinea:3,242:Figi:2,090:Isole Salomone:1,548:Vanuatu:1',
    'Micronesia': '583:Micronesia:1,584:Isole Marshall:1,585:Palau:1,520:Nauru:1,296:Kiribati:1',
    'Polinesia': '882:Samoa:1,776:Tonga:1,798:Tuvalu:1:-8.5:179.2',
  },
};

export const CONTINENTS = Object.keys(RAW) as Continent[];

export const COUNTRIES: Country[] = CONTINENTS.flatMap((continent) =>
  Object.entries(RAW[continent]).flatMap(([region, list]) =>
    list.split(',').map((s): Country => {
      const [id, name, lv, lat, lon] = s.split(':');
      const level = +lv;
      return {
        id, name, region, continent, level,
        defense: 40 + level * level * 11 + level * 25,
        reward: 500 + level * 450 + level * level * 120,
        ll: lat ? [+lat, +lon] : undefined,
      };
    }),
  ),
);
