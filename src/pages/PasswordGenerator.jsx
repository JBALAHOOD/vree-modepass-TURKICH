import React, { useState, useCallback, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Slider from '../components/Slider'
import Checkbox from '../components/Checkbox'
import { ShieldIcon, RefreshIcon, CopyIcon, CheckIcon } from '../components/Icons'

export default function PasswordGenerator() {
  const [length, setLength] = useState([16])
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const [strength, setStrength] = useState(0)

  // SEO Meta Tags
  useEffect(() => {
    document.title = "Güçlü Şifre Oluşturucu - Güvenli ve Rastgele Şifreler"
    
    const setMeta = (name, content) => {
      let element = document.querySelector(`meta[name="${name}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute('name', name)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    setMeta('description', 'Güçlü Şifre Oluşturucu ile saniyeler içinde güvenli, rastgele ve kırılması zor şifreler oluşturun. Şifre uzunluğunu ve karakter türlerini (büyük harf, küçük harf, rakam, sembol) kolayca ayarlayın.')
    setMeta('keywords', 'şifre oluşturucu, güçlü şifre, güvenli şifre, rastgele şifre, şifre üretici, password generator, parola oluşturucu, türkçe şifre oluşturucu')
    
    // Viewport ve Charset kontrolü
    if (!document.querySelector('meta[name="viewport"]')) {
      const viewport = document.createElement('meta')
      viewport.name = "viewport"
      viewport.content = "width=device-width, initial-scale=1.0"
      document.head.appendChild(viewport)
    }
    
    if (!document.querySelector('meta[charset]')) {
      const charset = document.createElement('meta')
      charset.setAttribute('charset', 'UTF-8')
      document.head.prepend(charset)
    }
  }, [])

  const generatePassword = useCallback(() => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowercase = 'abcdefghijklmnopqrstuvwxyz'
    const numbers = '0123456789'
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

    let charset = ''
    if (includeUppercase) charset += uppercase
    if (includeLowercase) charset += lowercase
    if (includeNumbers) charset += numbers
    if (includeSymbols) charset += symbols

    if (!charset) return

    let newPassword = ''
    const passwordLength = length[0]
    
    // Ensure at least one character from each selected type
    if (includeUppercase) newPassword += uppercase[Math.floor(Math.random() * uppercase.length)]
    if (includeLowercase) newPassword += lowercase[Math.floor(Math.random() * lowercase.length)]
    if (includeNumbers) newPassword += numbers[Math.floor(Math.random() * numbers.length)]
    if (includeSymbols) newPassword += symbols[Math.floor(Math.random() * symbols.length)]

    // Fill the rest randomly
    for (let i = newPassword.length; i < passwordLength; i++) {
      newPassword += charset[Math.floor(Math.random() * charset.length)]
    }

    // Shuffle the password
    newPassword = newPassword.split('').sort(() => Math.random() - 0.5).join('')
    
    setPassword(newPassword)
    calculateStrength(newPassword)
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols])

  const calculateStrength = (pwd) => {
    let score = 0
    if (pwd.length >= 8) score += 1
    if (pwd.length >= 12) score += 1
    if (/[A-Z]/.test(pwd)) score += 1
    if (/[a-z]/.test(pwd)) score += 1
    if (/[0-9]/.test(pwd)) score += 1
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1
    setStrength(score)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Kopyalama başarısız:', err)
    }
  }

  const getStrengthColor = () => {
    if (strength <= 2) return 'bg-red-500'
    if (strength <= 4) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const getStrengthText = () => {
    if (strength <= 2) return 'Zayıf'
    if (strength <= 4) return 'Orta'
    return 'Güçlü'
  }

  useEffect(() => {
    generatePassword()
  }, [generatePassword])

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 flex items-center justify-center font-inter">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <header className="text-center mb-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
              <ShieldIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              Güçlü Şifre Oluşturucu
            </h1>
          </div>
          <p className="text-gray-600 text-base sm:text-lg font-medium px-4">
            Güvenli ve rastgele şifreleri saniyeler içinde oluşturun
          </p>
        </header>

        {/* Main Card */}
        <section className="animate-slide-up" aria-labelledby="password-settings">
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <div className="flex items-center gap-2">
                <RefreshIcon className="w-5 h-5 text-primary-600" />
                <h2 id="password-settings" className="text-xl font-semibold text-gray-800">Şifre Ayarları</h2>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-8">
              {/* Password Length */}
              <fieldset className="space-y-4">
                <legend className="text-base font-medium text-gray-700">
                  Şifre Uzunluğu: {length[0]} karakter
                </legend>
                <Slider
                  value={length}
                  onChange={setLength}
                  max={32}
                  min={8}
                  step={1}
                  className="w-full"
                  aria-label="Şifre uzunluğu seçici"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>8</span>
                  <span>32</span>
                </div>
              </fieldset>

              {/* Character Options */}
              <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <legend className="sr-only">Karakter türü seçenekleri</legend>
                <Checkbox
                  id="uppercase"
                  checked={includeUppercase}
                  onChange={setIncludeUppercase}
                  label="Büyük Harfler (A-Z)"
                />
                
                <Checkbox
                  id="lowercase"
                  checked={includeLowercase}
                  onChange={setIncludeLowercase}
                  label="Küçük Harfler (a-z)"
                />
                
                <Checkbox
                  id="numbers"
                  checked={includeNumbers}
                  onChange={setIncludeNumbers}
                  label="Rakamlar (0-9)"
                />
                
                <Checkbox
                  id="symbols"
                  checked={includeSymbols}
                  onChange={setIncludeSymbols}
                  label="Semboller (!@#$...)"
                />
              </fieldset>

              {/* Generate Button */}
              <Button
                onClick={generatePassword}
                className="w-full h-12 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <RefreshIcon className="w-5 h-5 mr-2" />
                Oluştur
              </Button>

              {/* Password Output */}
              {password && (
                <div className="space-y-4 animate-slide-up">
                  <label className="text-base font-medium text-gray-700">
                    Oluşturulan Şifre
                  </label>
                  
                  {/* Password Strength */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Güvenlik Seviyesi</span>
                      <span className={`text-sm font-medium ${
                        strength <= 2 ? 'text-red-600' : 
                        strength <= 4 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {getStrengthText()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${getStrengthColor()}`}
                        style={{ width: `${(strength / 6) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Password Display */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      value={password}
                      readOnly
                      className="font-mono text-sm sm:text-lg bg-gray-50 border-2 border-gray-200 focus:border-primary-500 flex-1"
                    />
                    <Button
                      onClick={copyToClipboard}
                      variant="outline"
                      className="px-4 hover:bg-primary-50 hover:border-primary-300 transition-colors whitespace-nowrap"
                    >
                      {copied ? (
                        <div className="flex items-center gap-1">
                          <CheckIcon className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-sm">Kopyalandı</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <CopyIcon className="w-4 h-4" />
                          <span className="text-sm">Kopyala</span>
                        </div>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Backlinks Section */}
        <div className="mt-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Card className="shadow-lg border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <h3 className="text-lg font-semibold text-gray-800 text-center">
                Faydalı Bağlantılar
              </h3>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">Siber Güvenlik</h4>
                  <div className="space-y-2">
                    <a 
                      href="https://www.btk.gov.tr/siber-guvenlik" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                    >
                      BTK Siber Güvenlik
                    </a>
                    <a 
                      href="https://www.usom.gov.tr/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                    >
                      USOM - Ulusal Siber Olaylar
                    </a>
                    <a 
                      href="https://www.tsk.tr/Sayfalar/ANA_SAYFA/SiberGuvenlik.aspx" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                    >
                      TSK Siber Güvenlik
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2">Şifre Yöneticileri</h4>
                  <div className="space-y-2">
                    <a 
                      href="https://bitwarden.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-green-600 hover:text-green-800 hover:underline transition-colors"
                    >
                      Bitwarden
                    </a>
                    <a 
                      href="https://1password.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-green-600 hover:text-green-800 hover:underline transition-colors"
                    >
                      1Password
                    </a>
                    <a 
                      href="https://www.lastpass.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-green-600 hover:text-green-800 hover:underline transition-colors"
                    >
                      LastPass
                    </a>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-2">Güvenlik Araçları</h4>
                  <div className="space-y-2">
                    <a 
                      href="https://haveibeenpwned.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-purple-600 hover:text-purple-800 hover:underline transition-colors"
                    >
                      Have I Been Pwned?
                    </a>
                    <a 
                      href="https://www.virustotal.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-purple-600 hover:text-purple-800 hover:underline transition-colors"
                    >
                      VirusTotal
                    </a>
                    <a 
                      href="https://www.shodan.io/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-sm text-purple-600 hover:text-purple-800 hover:underline transition-colors"
                    >
                      Shodan
                    </a>
                  </div>
                </div>
              </div>

              {/* Additional Links Row */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <a 
                  href="https://www.mozilla.org/tr/security/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-gray-600 hover:text-primary-600 hover:underline transition-colors font-medium"
                >
                  Mozilla Güvenlik
                </a>
                <a 
                  href="https://www.google.com/intl/tr/chrome/privacy/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-gray-600 hover:text-primary-600 hover:underline transition-colors font-medium"
                >
                  Chrome Gizlilik
                </a>
                <a 
                  href="https://www.microsoft.com/tr-tr/security/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-gray-600 hover:text-primary-600 hover:underline transition-colors font-medium"
                >
                  Microsoft Güvenlik
                </a>
                <a 
                  href="https://www.apple.com/tr/privacy/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-gray-600 hover:text-primary-600 hover:underline transition-colors font-medium"
                >
                  Apple Gizlilik
                </a>
              </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-gray-600 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <p className="text-sm">
            © 2025 Güçlü Şifre Oluşturucu - Tüm Hakları Saklıdır.
            <span className="mx-2 text-gray-400">|</span>
            <a 
              href="/privacy-about" 
              className="font-medium text-primary-600 hover:text-primary-800 hover:underline transition-colors"
            >
              Gizlilik ve Hakkında
            </a>
            <span className="mx-2 text-gray-400">|</span>
            <a 
              href="https://www.btk.gov.tr/siber-guvenlik" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-medium text-primary-600 hover:text-primary-800 hover:underline transition-colors"
            >
              Güvenlik İpuçları
            </a>
          </p>
        </footer>
      </div>
    </main>
  )
}