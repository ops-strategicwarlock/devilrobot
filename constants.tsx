
import { OsintNode } from './types';

export const OSINT_DATA: OsintNode[] = [
  {
    id: 'usernames',
    name: 'Usernames',
    children: [
      { id: 'u-search', name: 'Search Engines', children: [
        { id: 'u-google', name: 'Google', url: 'https://www.google.com' },
        { id: 'u-bing', name: 'Bing', url: 'https://www.bing.com' },
        { id: 'u-yandex', name: 'Yandex', url: 'https://www.yandex.com' }
      ]},
      { id: 'u-specific', name: 'Specific Sites', children: [
        { id: 'u-knowem', name: 'Knowem', url: 'https://knowem.com/' },
        { id: 'u-namechk', name: 'Namechk', url: 'https://namechk.com/' },
        { id: 'u-whatsmyname', name: 'WhatsMyName', url: 'https://whatsmyname.app/' }
      ]}
    ]
  },
  {
    id: 'email',
    name: 'Email Addresses',
    children: [
      { id: 'e-search', name: 'Email Search', children: [
        { id: 'e-hunter', name: 'Hunter.io', url: 'https://hunter.io/' },
        { id: 'e-voila', name: 'VoilaNorbert', url: 'https://www.voilanorbert.com/' },
        { id: 'e-skymem', name: 'Skymem', url: 'http://www.skymem.info/' }
      ]},
      { id: 'e-verify', name: 'Verification', children: [
        { id: 'e-mailtester', name: 'MailTester', url: 'http://mailtester.com/' },
        { id: 'e-verify-addr', name: 'VerifyAddress', url: 'https://verify-email.org/' }
      ]},
      { id: 'e-breach', name: 'Breach Data', children: [
        { id: 'e-hibp', name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/' },
        { id: 'e-dehashed', name: 'DeHashed', url: 'https://www.dehashed.com/' }
      ]}
    ]
  },
  {
    id: 'domain',
    name: 'Domain Names',
    children: [
      { id: 'd-whois', name: 'Whois', children: [
        { id: 'd-whois-com', name: 'Whois.com', url: 'https://www.whois.com/whois/' },
        { id: 'd-domaintools', name: 'DomainTools', url: 'http://whois.domaintools.com/' }
      ]},
      { id: 'd-subdomain', name: 'Subdomains', children: [
        { id: 'd-crtsh', name: 'crt.sh', url: 'https://crt.sh/' },
        { id: 'd-securitytrails', name: 'SecurityTrails', url: 'https://securitytrails.com/' }
      ]},
      { id: 'd-discovery', name: 'Discovery', children: [
        { id: 'd-shodan', name: 'Shodan', url: 'https://www.shodan.io/' },
        { id: 'd-censys', name: 'Censys', url: 'https://censys.io/' }
      ]}
    ]
  },
  {
    id: 'ip',
    name: 'IP Addresses',
    children: [
      { id: 'ip-geo', name: 'Geolocation', children: [
        { id: 'ip-stack', name: 'IPStack', url: 'https://ipstack.com/' },
        { id: 'ip-info', name: 'IPInfo.io', url: 'https://ipinfo.io/' }
      ]},
      { id: 'ip-reputation', name: 'Reputation', children: [
        { id: 'ip-abuseipdb', name: 'AbuseIPDB', url: 'https://www.abuseipdb.com/' },
        { id: 'ip-virustotal', name: 'VirusTotal', url: 'https://www.virustotal.com/' }
      ]}
    ]
  },
  {
    id: 'social',
    name: 'Social Networks',
    children: [
      { id: 's-facebook', name: 'Facebook', children: [
        { id: 's-fb-search', name: 'Facebook Search', url: 'https://www.facebook.com/search' }
      ]},
      { id: 's-twitter', name: 'Twitter / X', children: [
        { id: 's-tw-advanced', name: 'Advanced Search', url: 'https://twitter.com/search-advanced' },
        { id: 's-tw-tinfoleak', name: 'Tinfoleak', url: 'https://tinfoleak.com/' }
      ]},
      { id: 's-instagram', name: 'Instagram', children: [
        { id: 's-ig-dumpnoir', name: 'Dumpnoir', url: 'https://dumpnoir.com/' }
      ]},
      { id: 's-linkedin', name: 'LinkedIn', children: [
        { id: 's-li-search', name: 'LinkedIn Search', url: 'https://www.linkedin.com/search/results/all/' }
      ]}
    ]
  },
  {
    id: 'images',
    name: 'Images / Videos',
    children: [
      { id: 'im-reverse', name: 'Reverse Search', children: [
        { id: 'im-tineye', name: 'TinEye', url: 'https://tineye.com/' },
        { id: 'im-google-lens', name: 'Google Lens', url: 'https://lens.google/' },
        { id: 'im-pimeyes', name: 'PimEyes', url: 'https://pimeyes.com/' }
      ]},
      { id: 'im-metadata', name: 'Exif / Metadata', children: [
        { id: 'im-exif-viewer', name: 'Exif Viewer', url: 'http://exif-viewer.com/' },
        { id: 'im-jeffrey', name: "Jeffrey's Image Metadata", url: 'http://exif.regex.info/exif.cgi' }
      ]}
    ]
  },
  {
    id: 'location',
    name: 'Maps / Location',
    children: [
      { id: 'loc-maps', name: 'Satellite / Street', children: [
        { id: 'loc-google-maps', name: 'Google Maps', url: 'https://www.google.com/maps' },
        { id: 'loc-yandex-maps', name: 'Yandex Maps', url: 'https://yandex.com/maps/' },
        { id: 'loc-wikimapia', name: 'Wikimapia', url: 'http://wikimapia.org/' }
      ]},
      { id: 'loc-webcams', name: 'Webcams', children: [
        { id: 'loc-insecam', name: 'Insecam', url: 'http://www.insecam.org/' },
        { id: 'loc-skylinewebcams', name: 'SkylineWebcams', url: 'https://www.skylinewebcams.com/' }
      ]}
    ]
  }
];
