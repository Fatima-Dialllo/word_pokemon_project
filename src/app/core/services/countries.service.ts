import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, timeout } from 'rxjs/operators';
import { ApiService } from './api.service';
import { Country, CountryListItem } from '../../shared/models';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {
  constructor(private apiService: ApiService) {}

  getAllCountries(): Observable<CountryListItem[]> {
    // Données locales pour un chargement instantané
    const localCountries: CountryListItem[] = [
      { name: 'France', cca2: 'FR', flag: 'https://flagcdn.com/w320/fr.png', region: 'Europe', population: 67391582, area: 551695, latlng: [46.2276, 2.2137] },
      { name: 'Allemagne', cca2: 'DE', flag: 'https://flagcdn.com/w320/de.png', region: 'Europe', population: 83240525, area: 357022, latlng: [51.1657, 10.4515] },
      { name: 'Espagne', cca2: 'ES', flag: 'https://flagcdn.com/w320/es.png', region: 'Europe', population: 46754778, area: 505990, latlng: [40.4637, -3.7492] },
      { name: 'Italie', cca2: 'IT', flag: 'https://flagcdn.com/w320/it.png', region: 'Europe', population: 59554023, area: 301340, latlng: [41.8719, 12.5674] },
      { name: 'Portugal', cca2: 'PT', flag: 'https://flagcdn.com/w320/pt.png', region: 'Europe', population: 10319597, area: 92090, latlng: [39.3999, -8.2245] },
      { name: 'Belgique', cca2: 'BE', flag: 'https://flagcdn.com/w320/be.png', region: 'Europe', population: 11555997, area: 30528, latlng: [50.5039, 4.4699] },
      { name: 'Suisse', cca2: 'CH', flag: 'https://flagcdn.com/w320/ch.png', region: 'Europe', population: 8654622, area: 41285, latlng: [46.8182, 8.2275] },
      { name: 'Autriche', cca2: 'AT', flag: 'https://flagcdn.com/w320/at.png', region: 'Europe', population: 9006398, area: 83879, latlng: [47.5162, 14.5501] },
      { name: 'Pays-Bas', cca2: 'NL', flag: 'https://flagcdn.com/w320/nl.png', region: 'Europe', population: 1723102, area: 41543, latlng: [52.1326, 5.2913] },
      { name: 'Suède', cca2: 'SE', flag: 'https://flagcdn.com/w320/se.png', region: 'Europe', population: 10353442, area: 450295, latlng: [60.1282, 18.6435] },
      { name: 'Norvège', cca2: 'NO', flag: 'https://flagcdn.com/w320/no.png', region: 'Europe', population: 5421241, area: 323802, latlng: [60.4720, 8.4689] },
      { name: 'Danemark', cca2: 'DK', flag: 'https://flagcdn.com/w320/dk.png', region: 'Europe', population: 5893418, area: 43094, latlng: [56.2639, 9.5018] },
      { name: 'Finlande', cca2: 'FI', flag: 'https://flagcdn.com/w320/fi.png', region: 'Europe', population: 5540720, area: 338424, latlng: [61.9241, 25.7482] },
      { name: 'Pologne', cca2: 'PL', flag: 'https://flagcdn.com/w320/pl.png', region: 'Europe', population: 37996887, area: 312696, latlng: [51.9194, 19.1451] },
      { name: 'République Tchèque', cca2: 'CZ', flag: 'https://flagcdn.com/w320/cz.png', region: 'Europe', population: 10708981, area: 78867, latlng: [49.8175, 15.4730] },
      { name: 'Hongrie', cca2: 'HU', flag: 'https://flagcdn.com/w320/hu.png', region: 'Europe', population: 9643462, area: 93028, latlng: [47.1625, 19.5033] },
      { name: 'Roumanie', cca2: 'RO', flag: 'https://flagcdn.com/w320/ro.png', region: 'Europe', population: 19286123, area: 238397, latlng: [45.9432, 24.9668] },
      { name: 'Bulgarie', cca2: 'BG', flag: 'https://flagcdn.com/w320/bg.png', region: 'Europe', population: 6924844, area: 110879, latlng: [42.7339, 25.4858] },
      { name: 'Grèce', cca2: 'GR', flag: 'https://flagcdn.com/w320/gr.png', region: 'Europe', population: 10473455, area: 131957, latlng: [39.0742, 21.8243] },
      { name: 'Turquie', cca2: 'TR', flag: 'https://flagcdn.com/w320/tr.png', region: 'Asia', population: 84339067, area: 783562, latlng: [38.9637, 35.2433] },
      { name: 'Russie', cca2: 'RU', flag: 'https://flagcdn.com/w320/ru.png', region: 'Europe', population: 145912025, area: 17098242, latlng: [61.5240, 105.3188] },
      { name: 'Ukraine', cca2: 'UA', flag: 'https://flagcdn.com/w320/ua.png', region: 'Europe', population: 43733762, area: 603500, latlng: [48.3794, 31.1656] },
      { name: 'Royaume-Uni', cca2: 'GB', flag: 'https://flagcdn.com/w320/gb.png', region: 'Europe', population: 67886011, area: 243610, latlng: [55.3781, -3.4360] },
      { name: 'Irlande', cca2: 'IE', flag: 'https://flagcdn.com/w320/ie.png', region: 'Europe', population: 4994724, area: 70273, latlng: [53.4129, -8.2439] },
      { name: 'Islande', cca2: 'IS', flag: 'https://flagcdn.com/w320/is.png', region: 'Europe', population: 373484, area: 103000, latlng: [64.9631, -19.0208] },
      { name: 'États-Unis', cca2: 'US', flag: 'https://flagcdn.com/w320/us.png', region: 'Americas', population: 331893745, area: 9833517, latlng: [37.0902, -95.7129] },
      { name: 'Canada', cca2: 'CA', flag: 'https://flagcdn.com/w320/ca.png', region: 'Americas', population: 38246108, area: 9984670, latlng: [56.1304, -106.3468] },
      { name: 'Mexique', cca2: 'MX', flag: 'https://flagcdn.com/w320/mx.png', region: 'Americas', population: 128932753, area: 1964375, latlng: [23.6345, -102.5528] },
      { name: 'Brésil', cca2: 'BR', flag: 'https://flagcdn.com/w320/br.png', region: 'Americas', population: 213993437, area: 8515767, latlng: [-14.2350, -51.9253] },
      { name: 'Argentine', cca2: 'AR', flag: 'https://flagcdn.com/w320/ar.png', region: 'Americas', population: 45605826, area: 2780400, latlng: [-38.4161, -63.6167] },
      { name: 'Chili', cca2: 'CL', flag: 'https://flagcdn.com/w320/cl.png', region: 'Americas', population: 19493184, area: 756102, latlng: [-35.6751, -71.5430] },
      { name: 'Pérou', cca2: 'PE', flag: 'https://flagcdn.com/w320/pe.png', region: 'Americas', population: 32971854, area: 1285216, latlng: [-9.1900, -75.0152] },
      { name: 'Colombie', cca2: 'CO', flag: 'https://flagcdn.com/w320/co.png', region: 'Americas', population: 50882891, area: 1141748, latlng: [4.5709, -74.2973] },
      { name: 'Vénézuéla', cca2: 'VE', flag: 'https://flagcdn.com/w320/ve.png', region: 'Americas', population: 28435940, area: 916445, latlng: [6.4238, -66.5897] },
      { name: 'Chine', cca2: 'CN', flag: 'https://flagcdn.com/w320/cn.png', region: 'Asia', population: 1439323776, area: 9596961, latlng: [35.8617, 104.1954] },
      { name: 'Japon', cca2: 'JP', flag: 'https://flagcdn.com/w320/jp.png', region: 'Asia', population: 125836021, area: 377975, latlng: [36.2048, 138.2529] },
      { name: 'Inde', cca2: 'IN', flag: 'https://flagcdn.com/w320/in.png', region: 'Asia', population: 1380004385, area: 3287263, latlng: [20.5937, 78.9629] },
      { name: 'Corée du Sud', cca2: 'KR', flag: 'https://flagcdn.com/w320/kr.png', region: 'Asia', population: 51780579, area: 100210, latlng: [35.9078, 127.7669] },
      { name: 'Indonésie', cca2: 'ID', flag: 'https://flagcdn.com/w320/id.png', region: 'Asia', population: 273523621, area: 1904569, latlng: [-0.7893, 113.9213] },
      { name: 'Thaïlande', cca2: 'TH', flag: 'https://flagcdn.com/w320/th.png', region: 'Asia', population: 69799978, area: 513120, latlng: [15.8700, 100.9925] },
      { name: 'Vietnam', cca2: 'VN', flag: 'https://flagcdn.com/w320/vn.png', region: 'Asia', population: 97338579, area: 331212, latlng: [14.0583, 108.2772] },
      { name: 'Philippines', cca2: 'PH', flag: 'https://flagcdn.com/w320/ph.png', region: 'Asia', population: 109581078, area: 300000, latlng: [12.8797, 121.7740] },
      { name: 'Malaisie', cca2: 'MY', flag: 'https://flagcdn.com/w320/my.png', region: 'Asia', population: 32365999, area: 330803, latlng: [4.2105, 101.9758] },
      { name: 'Singapour', cca2: 'SG', flag: 'https://flagcdn.com/w320/sg.png', region: 'Asia', population: 5850342, area: 728, latlng: [1.3521, 103.8198] },
      { name: 'Australie', cca2: 'AU', flag: 'https://flagcdn.com/w320/au.png', region: 'Oceania', population: 25687041, area: 7692024, latlng: [-25.2744, 133.7751] },
      { name: 'Nouvelle-Zélande', cca2: 'NZ', flag: 'https://flagcdn.com/w320/nz.png', region: 'Oceania', population: 4822233, area: 268838, latlng: [-40.9006, 174.8860] },
      { name: 'Afrique du Sud', cca2: 'ZA', flag: 'https://flagcdn.com/w320/za.png', region: 'Africa', population: 59308690, area: 1221037, latlng: [-30.5595, 22.9375] },
      { name: 'Égypte', cca2: 'EG', flag: 'https://flagcdn.com/w320/eg.png', region: 'Africa', population: 102334404, area: 1002450, latlng: [26.8206, 30.8025] },
      { name: 'Nigéria', cca2: 'NG', flag: 'https://flagcdn.com/w320/ng.png', region: 'Africa', population: 206139589, area: 923768, latlng: [9.0820, 8.6753] },
      { name: 'Kenya', cca2: 'KE', flag: 'https://flagcdn.com/w320/ke.png', region: 'Africa', population: 53771296, area: 580367, latlng: [-0.0236, 37.9062] },
      { name: 'Maroc', cca2: 'MA', flag: 'https://flagcdn.com/w320/ma.png', region: 'Africa', population: 36910560, area: 446550, latlng: [31.7917, -7.0926] },
      { name: 'Algérie', cca2: 'DZ', flag: 'https://flagcdn.com/w320/dz.png', region: 'Africa', population: 43851044, area: 2381741, latlng: [28.0339, 1.6596] },
      { name: 'Tunisie', cca2: 'TN', flag: 'https://flagcdn.com/w320/tn.png', region: 'Africa', population: 11818619, area: 163610, latlng: [33.8869, 9.5375] },
      { name: 'Sénégal', cca2: 'SN', flag: 'https://flagcdn.com/w320/sn.png', region: 'Africa', population: 16743927, area: 196722, latlng: [14.4974, -14.4524] },
      { name: 'Côte d\'Ivoire', cca2: 'CI', flag: 'https://flagcdn.com/w320/ci.png', region: 'Africa', population: 26378274, area: 322463, latlng: [7.5399, -5.4476] },
      { name: 'Ghana', cca2: 'GH', flag: 'https://flagcdn.com/w320/gh.png', region: 'Africa', population: 31072940, area: 238533, latlng: [7.9465, -1.0232] },
      { name: 'Mali', cca2: 'ML', flag: 'https://flagcdn.com/w320/ml.png', region: 'Africa', population: 20086558, area: 1240192, latlng: [17.5707, -3.9962] },
      { name: 'Cameroun', cca2: 'CM', flag: 'https://flagcdn.com/w320/cm.png', region: 'Africa', population: 27544536, area: 475442, latlng: [3.8480, 11.5021] },
      { name: 'Éthiopie', cca2: 'ET', flag: 'https://flagcdn.com/w320/et.png', region: 'Africa', population: 114963588, area: 1104300, latlng: [9.1450, 40.4897] },
      { name: 'Tanzanie', cca2: 'TZ', flag: 'https://flagcdn.com/w320/tz.png', region: 'Africa', population: 61497553, area: 947300, latlng: [-6.3690, 34.8888] },
      { name: 'Ouganda', cca2: 'UG', flag: 'https://flagcdn.com/w320/ug.png', region: 'Africa', population: 47123356, area: 241038, latlng: [1.3733, 32.2903] },
      { name: 'Zambie', cca2: 'ZM', flag: 'https://flagcdn.com/w320/zm.png', region: 'Africa', population: 19477623, area: 752612, latlng: [-13.1339, 27.8493] },
      { name: 'Zimbabwe', cca2: 'ZW', flag: 'https://flagcdn.com/w320/zw.png', region: 'Africa', population: 14862924, area: 390757, latlng: [-19.0154, 29.1549] },
      { name: 'Botswana', cca2: 'BW', flag: 'https://flagcdn.com/w320/bw.png', region: 'Africa', population: 2351627, area: 582000, latlng: [-22.3285, 24.6849] },
      { name: 'Namibie', cca2: 'NA', flag: 'https://flagcdn.com/w320/na.png', region: 'Africa', population: 2540905, area: 825615, latlng: [-22.9576, 18.4904] },
      { name: 'Angola', cca2: 'AO', flag: 'https://flagcdn.com/w320/ao.png', region: 'Africa', population: 32866272, area: 1246700, latlng: [-11.2027, 17.8739] },
      { name: 'Mozambique', cca2: 'MZ', flag: 'https://flagcdn.com/w320/mz.png', region: 'Africa', population: 31255435, area: 801590, latlng: [-18.6657, 35.5296] },
      { name: 'Madagascar', cca2: 'MG', flag: 'https://flagcdn.com/w320/mg.png', region: 'Africa', population: 27691245, area: 587041, latlng: [-18.7669, 46.8691] },
      { name: 'Île Maurice', cca2: 'MU', flag: 'https://flagcdn.com/w320/mu.png', region: 'Africa', population: 1265774, area: 2040, latlng: [-20.3484, 57.5522] },
      { name: 'Seychelles', cca2: 'SC', flag: 'https://flagcdn.com/w320/sc.png', region: 'Africa', population: 98347, area: 462, latlng: [-4.6796, 55.4920] },
      { name: 'Gabon', cca2: 'GA', flag: 'https://flagcdn.com/w320/ga.png', region: 'Africa', population: 2225734, area: 267668, latlng: [-0.8037, 11.6094] },
      { name: 'Congo', cca2: 'CG', flag: 'https://flagcdn.com/w320/cg.png', region: 'Africa', population: 5518087, area: 342000, latlng: [-0.2280, 15.8277] },
      { name: 'RD Congo', cca2: 'CD', flag: 'https://flagcdn.com/w320/cd.png', region: 'Africa', population: 95894118, area: 2344858, latlng: [-4.0383, 21.7587] },
      { name: 'Somalie', cca2: 'SO', flag: 'https://flagcdn.com/w320/so.png', region: 'Africa', population: 15893222, area: 637657, latlng: [5.1521, 46.1996] },
      { name: 'Soudan', cca2: 'SD', flag: 'https://flagcdn.com/w320/sd.png', region: 'Africa', population: 43849260, area: 1886068, latlng: [12.8628, 30.2176] },
      { name: 'Libye', cca2: 'LY', flag: 'https://flagcdn.com/w320/ly.png', region: 'Africa', population: 6871292, area: 1759540, latlng: [26.3351, 17.2283] },
      { name: 'Tchad', cca2: 'TD', flag: 'https://flagcdn.com/w320/td.png', region: 'Africa', population: 16425864, area: 1284000, latlng: [15.4542, 18.7322] },
      { name: 'Niger', cca2: 'NE', flag: 'https://flagcdn.com/w320/ne.png', region: 'Africa', population: 24206644, area: 1267000, latlng: [17.6078, 8.0817] },
      { name: 'Burkina Faso', cca2: 'BF', flag: 'https://flagcdn.com/w320/bf.png', region: 'Africa', population: 20903273, area: 272967, latlng: [12.2383, -1.5616] },
      { name: 'Bénin', cca2: 'BJ', flag: 'https://flagcdn.com/w320/bj.png', region: 'Africa', population: 12123200, area: 114763, latlng: [9.6412, 1.2153] },
      { name: 'Togo', cca2: 'TG', flag: 'https://flagcdn.com/w320/tg.png', region: 'Africa', population: 8278724, area: 56785, latlng: [8.6195, 0.8248] },
      { name: 'Sierra Leone', cca2: 'SL', flag: 'https://flagcdn.com/w320/sl.png', region: 'Africa', population: 7976983, area: 71740, latlng: [8.4606, -11.7799] },
      { name: 'Libéria', cca2: 'LR', flag: 'https://flagcdn.com/w320/lr.png', region: 'Africa', population: 5057677, area: 111369, latlng: [6.4281, -9.4295] },
      { name: 'Guinée', cca2: 'GN', flag: 'https://flagcdn.com/w320/gn.png', region: 'Africa', population: 13132795, area: 245857, latlng: [9.9456, -9.6966] },
      { name: 'Guinée-Bissau', cca2: 'GW', flag: 'https://flagcdn.com/w320/gw.png', region: 'Africa', population: 1968001, area: 36125, latlng: [11.8037, -15.1805] },
      { name: 'Guinée équatoriale', cca2: 'GQ', flag: 'https://flagcdn.com/w320/gq.png', region: 'Africa', population: 1403699, area: 28051, latlng: [1.5807, 10.2011] },
      { name: 'Sao Tomé-et-Principe', cca2: 'ST', flag: 'https://flagcdn.com/w320/st.png', region: 'Africa', population: 219159, area: 964, latlng: [0.1864, 6.6131] },
      { name: 'Cap-Vert', cca2: 'CV', flag: 'https://flagcdn.com/w320/cv.png', region: 'Africa', population: 549935, area: 4033, latlng: [16.0021, -24.0134] },
      { name: 'Comores', cca2: 'KM', flag: 'https://flagcdn.com/w320/km.png', region: 'Africa', population: 869595, area: 2235, latlng: [-11.8751, 43.8722] },
      { name: 'Djibouti', cca2: 'DJ', flag: 'https://flagcdn.com/w320/dj.png', region: 'Africa', population: 988000, area: 23200, latlng: [11.8251, 42.5903] },
      { name: 'Érythrée', cca2: 'ER', flag: 'https://flagcdn.com/w320/er.png', region: 'Africa', population: 3620644, area: 117600, latlng: [15.1794, 39.7823] },
      { name: 'Rwanda', cca2: 'RW', flag: 'https://flagcdn.com/w320/rw.png', region: 'Africa', population: 12952218, area: 26338, latlng: [-1.9403, 29.8739] },
      { name: 'Burundi', cca2: 'BI', flag: 'https://flagcdn.com/w320/bi.png', region: 'Africa', population: 11890784, area: 27834, latlng: [-3.3731, 29.9189] },
      { name: 'Tadjikistan', cca2: 'TJ', flag: 'https://flagcdn.com/w320/tj.png', region: 'Asia', population: 9537642, area: 143100, latlng: [38.8610, 71.2761] },
      { name: 'Kirghizistan', cca2: 'KG', flag: 'https://flagcdn.com/w320/kg.png', region: 'Asia', population: 6524195, area: 199951, latlng: [41.2044, 74.7661] },
      { name: 'Kazakhstan', cca2: 'KZ', flag: 'https://flagcdn.com/w320/kz.png', region: 'Asia', population: 18776707, area: 2724900, latlng: [48.0196, 66.9237] },
      { name: 'Ouzbékistan', cca2: 'UZ', flag: 'https://flagcdn.com/w320/uz.png', region: 'Asia', population: 33469203, area: 447400, latlng: [41.3775, 64.5853] },
      { name: 'Turkménistan', cca2: 'TM', flag: 'https://flagcdn.com/w320/tm.png', region: 'Asia', population: 6031200, area: 488100, latlng: [38.9697, 59.5563] },
      { name: 'Mongolie', cca2: 'MN', flag: 'https://flagcdn.com/w320/mn.png', region: 'Asia', population: 3278290, area: 1564110, latlng: [46.8625, 103.8467] },
      { name: 'Népal', cca2: 'NP', flag: 'https://flagcdn.com/w320/np.png', region: 'Asia', population: 29674859, area: 147181, latlng: [28.3949, 84.1240] },
      { name: 'Bhoutan', cca2: 'BT', flag: 'https://flagcdn.com/w320/bt.png', region: 'Asia', population: 771608, area: 38394, latlng: [27.5141, 90.4336] },
      { name: 'Bangladesh', cca2: 'BD', flag: 'https://flagcdn.com/w320/bd.png', region: 'Asia', population: 164689383, area: 147570, latlng: [23.6850, 90.3563] },
      { name: 'Sri Lanka', cca2: 'LK', flag: 'https://flagcdn.com/w320/lk.png', region: 'Asia', population: 21919000, area: 65610, latlng: [7.8731, 80.7718] },
      { name: 'Maldives', cca2: 'MV', flag: 'https://flagcdn.com/w320/mv.png', region: 'Asia', population: 540544, area: 300, latlng: [3.2028, 73.2207] },
      { name: 'Myanmar', cca2: 'MM', flag: 'https://flagcdn.com/w320/mm.png', region: 'Asia', population: 54409800, area: 676578, latlng: [21.9162, 95.9560] },
      { name: 'Laos', cca2: 'LA', flag: 'https://flagcdn.com/w320/la.png', region: 'Asia', population: 7275560, area: 236800, latlng: [19.8563, 102.4955] },
      { name: 'Cambodge', cca2: 'KH', flag: 'https://flagcdn.com/w320/kh.png', region: 'Asia', population: 16718965, area: 181035, latlng: [12.5657, 104.9910] },
      { name: 'Vietnam', cca2: 'VN', flag: 'https://flagcdn.com/w320/vn.png', region: 'Asia', population: 97338579, area: 331212, latlng: [14.0583, 108.2772] }
    ];
    
    return new Observable(observer => {
      // Chargement instantané sans délai
      observer.next(localCountries);
      observer.complete();
    });
  }

  getCountryByCode(code: string): Observable<Country> {
    return this.apiService.get<Country>(`https://restcountries.com/v3.1/alpha/${code}`);
  }

  searchCountries(query: string): Observable<CountryListItem[]> {
    return this.apiService.get<Country[]>(`https://restcountries.com/v3.1/name/${query}`).pipe(
      map(countries => countries.map(country => ({
        name: country.name.common,
        cca2: country.cca2,
        flag: country.flags.svg,
        region: country.region,
        population: country.population,
        area: country.area,
        latlng: country.latlng
      })))
    );
  }

  getCountriesByRegion(region: string): Observable<CountryListItem[]> {
    return this.apiService.get<Country[]>(`https://restcountries.com/v3.1/region/${region}`).pipe(
      map(countries => countries.map(country => ({
        name: country.name.common,
        cca2: country.cca2,
        flag: country.flags.svg,
        region: country.region,
        population: country.population,
        area: country.area,
        latlng: country.latlng
      })))
    );
  }
}
