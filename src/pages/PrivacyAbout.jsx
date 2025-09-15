import React, { useEffect } from 'react'
import { Card, CardContent, CardHeader } from '../components/Card'
import { ShieldIcon, CheckIcon, XIcon } from '../components/Icons'

export default function PrivacyAbout() {
  useEffect(() => {
    document.title = "Gizlilik ve Hakkında - Güçlü Şifre Oluşturucu"
    
    const setMeta = (name, content) => {
      let element = document.querySelector(`meta[name="${name}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute('name', name)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    setMeta('description', 'Şifre oluşturucu gizlilik politikası ve hakkında bilgileri. Şifreleriniz kaydedilmez, tüm işlemler yerel olarak gerçekleşir.')
    setMeta('keywords', 'gizlilik, privacy, şifre güvenliği, yerel işlem, veri korunması')
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 font-inter">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
              <ShieldIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              Gizlilik ve Hakkında
            </h1>
          </div>
          <p className="text-gray-600 text-base sm:text-lg font-medium px-4">
            Şifre güvenliğiniz ve gizliliğiniz önceliğimizdir
          </p>
        </header>

        {/* Navigation */}
        <div className="mb-8 text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <a 
            href="/" 
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-800 font-medium transition-colors"
          >
            ← Ana Sayfaya Dön
          </a>
        </div>

        {/* What We Do Section */}
        <section className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <CheckIcon className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-800">Ne Yapıyoruz</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Yerel Şifre Üretimi</h3>
                      <p className="text-gray-600 text-sm">Tüm şifreler tarayıcınızda yerel olarak oluşturulur</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Güvenli Algoritmalar</h3>
                      <p className="text-gray-600 text-sm">Kriptografik olarak güvenli rastgele sayı üretimi</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Açık Kaynak</h3>
                      <p className="text-gray-600 text-sm">Kodumuz şeffaf ve denetlenebilir</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Mobil Uyumlu</h3>
                      <p className="text-gray-600 text-sm">Tüm cihazlarda mükemmel çalışır</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Ücretsiz Kullanım</h3>
                      <p className="text-gray-600 text-sm">Hiçbir ücret veya kayıt gerektirmez</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Şifre Yöneticisi Uyumlu</h3>
                      <p className="text-gray-600 text-sm">Bitwarden, 1Password ile uyumlu</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* What We Don't Do Section */}
        <section className="mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <XIcon className="w-6 h-6 text-red-600" />
                <h2 className="text-xl font-semibold text-gray-800">Ne Yapmıyoruz</h2>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <XIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Şifre Kaydetmiyoruz</h3>
                      <p className="text-gray-600 text-sm">Oluşturulan şifreler hiçbir yerde saklanmaz</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <XIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Veri Toplamıyoruz</h3>
                      <p className="text-gray-600 text-sm">Kişisel bilgilerinizi toplamıyoruz</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <XIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Çerez Kullanmıyoruz</h3>
                      <p className="text-gray-600 text-sm">Takip çerezleri veya analitik kullanmıyoruz</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <XIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Sunucuya Göndermiyoruz</h3>
                      <p className="text-gray-600 text-sm">Hiçbir veri sunucularımıza iletilmez</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <XIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Kayıt Gerektirmiyoruz</h3>
                      <p className="text-gray-600 text-sm">Hesap oluşturma veya giriş yapma zorunluluğu yok</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <XIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Reklam Göstermiyoruz</h3>
                      <p className="text-gray-600 text-sm">Hiçbir reklam veya izleme kodu bulunmaz</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Technical Details */}
        <section className="mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <h2 className="text-xl font-semibold text-gray-800">Teknik Detaylar</h2>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray max-w-none">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Nasıl Çalışır?</h3>
                <p className="text-gray-600 mb-4">
                  Şifre oluşturucu, tarayıcınızın yerleşik <code className="bg-gray-100 px-2 py-1 rounded text-sm">crypto.getRandomValues()</code> 
                  API'sini kullanarak kriptografik olarak güvenli rastgele sayılar üretir. Bu sayılar, seçtiğiniz karakter 
                  kümesinden şifre oluşturmak için kullanılır.
                </p>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Güvenlik Önlemleri</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                  <li>Tüm işlemler client-side (istemci tarafında) gerçekleşir</li>
                  <li>Hiçbir ağ isteği yapılmaz</li>
                  <li>Şifreler bellekte geçici olarak tutulur ve sayfa yenilendiğinde silinir</li>
                  <li>HTTPS üzerinden güvenli bağlantı</li>
                  <li>Modern tarayıcı güvenlik standartları</li>
                </ul>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Öneriler</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Oluşturulan şifreleri güvenilir bir şifre yöneticisinde saklayın</li>
                  <li>Her hesap için farklı şifre kullanın</li>
                  <li>En az 12 karakter uzunluğunda şifreler tercih edin</li>
                  <li>Tüm karakter türlerini (büyük, küçük, rakam, sembol) dahil edin</li>
                  <li>Düzenli olarak şifrelerinizi güncelleyin</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact & Support */}
        <section className="mb-8 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <h2 className="text-xl font-semibold text-gray-800">İletişim ve Destek</h2>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-gray-600 mb-4">
                  Bu araç hakkında sorularınız varsa veya güvenlik endişeleriniz bulunuyorsa, 
                  lütfen aşağıdaki kaynaklardan yararlanın:
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  <a 
                    href="https://www.btk.gov.tr/siber-guvenlik" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    <h3 className="font-semibold text-blue-800 mb-2">BTK Siber Güvenlik</h3>
                    <p className="text-sm text-blue-600">Resmi siber güvenlik rehberi</p>
                  </a>
                  
                  <a 
                    href="https://www.usom.gov.tr/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
                  >
                    <h3 className="font-semibold text-green-800 mb-2">USOM</h3>
                    <p className="text-sm text-green-600">Ulusal Siber Olaylar Merkezi</p>
                  </a>
                  
                  <a 
                    href="https://haveibeenpwned.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-4 bg-purple-50 rounded-lg border border-purple-200 hover:bg-purple-100 transition-colors"
                  >
                    <h3 className="font-semibold text-purple-800 mb-2">Have I Been Pwned?</h3>
                    <p className="text-sm text-purple-600">Veri ihlali kontrolü</p>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <p className="text-sm">
            © 2025 Güçlü Şifre Oluşturucu - Gizliliğiniz ve güvenliğiniz önceliğimizdir.
          </p>
        </footer>
      </div>
    </main>
  )
}