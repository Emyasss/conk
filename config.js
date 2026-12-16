/* Cönk ayarları
   Microsoft'taki uygulama kaydını yaptıktan sonra yalnızca clientId satırındaki tırnakların arasına
   "Uygulama (istemci) kimliği"ni yapıştır, örn: clientId: '1a2b3c4d-5e6f-7a8b-9c0d-112233445566',
   Bu kimlik gizli değildir; notlarına erişim sağlamaz. */
window.CONK_CONFIG = {
  clientId: '5b6a9d37-e5bf-46e7-9efc-ecd718857fb1',
  tenant: 'consumers'   // kişisel Microsoft hesabı (Outlook, Hotmail, Live). İş/okul hesabı kullanacaksan 'common' yaz.
};
