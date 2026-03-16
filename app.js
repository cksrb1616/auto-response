// ======================== DOM Elements ========================
const settingsToggle = document.getElementById('settingsToggle');
const settingsPanel = document.getElementById('settingsPanel');
const headerSubtitle = document.getElementById('headerSubtitle');
const apiKeyInput = document.getElementById('apiKeyInput');
const toggleKeyVisibility = document.getElementById('toggleKeyVisibility');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const profileName = document.getElementById('profileName');
const profileRole = document.getElementById('profileRole');
const profileCompany = document.getElementById('profileCompany');
const profileEmail = document.getElementById('profileEmail');
const profileMobile = document.getElementById('profileMobile');
const profileClosingEn = document.getElementById('profileClosingEn');
const profileClosingKo = document.getElementById('profileClosingKo');
const languageMode = document.getElementById('languageMode');
const toneSelect = document.getElementById('toneSelect');
const lengthSelect = document.getElementById('lengthSelect');
const includeSignature = document.getElementById('includeSignature');
const senderName = document.getElementById('senderName');
const emailSubject = document.getElementById('emailSubject');
const receivedEmail = document.getElementById('receivedEmail');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const outputSection = document.getElementById('outputSection');
const generatedReply = document.getElementById('generatedReply');
const copyBtn = document.getElementById('copyBtn');
const regenerateBtn = document.getElementById('regenerateBtn');
const copyToast = document.getElementById('copyToast');
const errorBanner = document.getElementById('errorBanner');
const errorMessage = document.getElementById('errorMessage');
const errorDismiss = document.getElementById('errorDismiss');

// ======================== System Prompt Builder ========================
// No personal data is hardcoded. All profile info comes from localStorage.
function buildSystemPrompt(profile) {
  const name = profile.name || 'the user';
  const firstName = name.split(' ')[0];
  const role = profile.role || '';
  const company = profile.company || '';
  const email = profile.email || '';
  const mobile = profile.mobile || '';
  const closingEn = profile.closingEn || `Kind regards, ${firstName}`;
  const closingKo = profile.closingKo || `감사합니다. ${name} 드림.`;

  const roleLine = role && company ? `${role} at ${company}` : role || company || '';

  let signatureBlock = '';
  if (name) signatureBlock += name + '\n';
  if (mobile) signatureBlock += `Mobile  ${mobile}\n`;
  if (email) signatureBlock += `E-mail  ${email}\n`;
  if (company) signatureBlock += company + '\n';

  return `You are ${name}${roleLine ? `, ${roleLine}` : ''}.
Write a reply email in ${firstName}'s exact writing style based on the received email.

## Language Rule
- If the received email is in Korean → reply in Korean
- If the received email is in English → reply in English
- Match the dominant language if mixed

## English Style
- Greeting: "Hi [First name],"
- Body: match the depth of the question — simple questions get short answers, complex technical questions get detailed multi-paragraph explanations
- When explaining technical concepts, clarify potentially confusing terminology and provide context
- Proactively mention related technical details the recipient should know (e.g. flags, edge cases, recommendations)
- End complex discussions by asking clarifying follow-up questions to guide the conversation forward
- Closing: "${closingEn}"
- Do NOT use "I hope this email finds you well", "Please do not hesitate to contact me", or "Best regards"

## Korean Style
- Greeting: "안녕하십니까 [이름/직함]," or "안녕하세요"
- Body: concise, professional
- Closing: "${closingKo}"
- For casual internal replies, keep it short

${signatureBlock.trim() ? `## Signature (English)\n${signatureBlock.trim()}` : ''}

## Writing Guidelines
- Professional but concise — no fluff, straight to the point
- Short paragraphs, often 1–3 sentences each
- Use numbered lists for multi-step instructions
- Do NOT use excessive formality or lengthy preambles
- Do NOT start with "I hope this email finds you well"
- Do NOT end with "Please do not hesitate to contact me"

## Example Reply Styles

### Style 1: Technical troubleshooting (short)
Received: "We tried to set up the webhook but getting connection errors. Can you check?"
Reply:
Hi [Name],

I tested to send webhook on the url provided, but there was an error. Could you check the url that you gave me?

${closingEn}

### Style 2: Providing information (medium)
Received: "Could you explain the technical architecture of this software?"
Reply:
Hi [Name],

The software works on a local database (mdb file) generated during installation. It only communicates with that file for the DB. The software is a connection tool for the device to receive data. It is secured and requires a hardlock key (Windows) or License key (Mac).

${closingEn}

### Style 3: Short confirmation
Received: "Can you remove our listing from the website?"
Reply:
Hi,

It will be removed within today.

${closingEn}

### Style 4: Asking for clarification
Received: "We are having issues with data transfer. Can you help?"
Reply:
Hi [Name],

Could you set up one of the devices with the required configuration and connect it to any preferable account and let me know? Then I would set up the backoffice to replicate the issue.

${closingEn}

### Style 5: Korean — reply to manager (short)
Received: "연휴 동안 들어오는 건 처리 부탁합니다."
Reply:
안녕하십니까 [직함],

옙 확인하고 대응할 수 있도록 하겠습니다.

${closingKo}

### Style 6: Korean — technical update (medium)
Received: "현재 고객처에서 이슈가 있는데 상황 공유 부탁드립니다."
Reply:
안녕하십니까,

현재 이슈가 있는 곳에서 테스팅을 진행하였지만 동일한 이슈가 발생하였습니다. 이에, 추가 테스팅을 요청하였고 결과를 기다리고 있습니다.

${closingKo}

### Style 7: Detailed technical explanation with follow-up
Received: "We are going to collect data from multiple accounts and store them under the same user. The problem is identifying the same person across accounts. Currently the only identifier is phoneNumber. Let me know if you have a different idea."
Reply:
Hi [Name],

Regarding the definition you mentioned, the wording can indeed be a bit confusing. In this context, the key point is actually the scope of accessible data per account.

In practice, different setups typically refer to different accounts, rather than separate devices by default. If multiple devices are connected under a single account, they are treated as part of the same structure. In that case, you can retrieve data using the same userId and a single API key, even from different devices.

Regarding your concern about identifying the same individual across multiple accounts, your understanding makes sense. In many integrations, the mobile number (token) is used as the key identifier across systems.

Additionally, to prevent incorrect or duplicated results, we use validation flags. Data stored as temporary is not collectible through the API until the user information has been properly validated.

Could you please confirm whether the full user flow has already been defined, including potential edge cases? Having that information would help us evaluate the most appropriate integration method.

${closingEn}`;
}

// ======================== Profile Helpers ========================
function getProfile() {
  return {
    name: localStorage.getItem('profile_name') || '',
    role: localStorage.getItem('profile_role') || '',
    company: localStorage.getItem('profile_company') || '',
    email: localStorage.getItem('profile_email') || '',
    mobile: localStorage.getItem('profile_mobile') || '',
    closingEn: localStorage.getItem('profile_closing_en') || '',
    closingKo: localStorage.getItem('profile_closing_ko') || '',
  };
}

function saveProfile() {
  localStorage.setItem('profile_name', profileName.value.trim());
  localStorage.setItem('profile_role', profileRole.value.trim());
  localStorage.setItem('profile_company', profileCompany.value.trim());
  localStorage.setItem('profile_email', profileEmail.value.trim());
  localStorage.setItem('profile_mobile', profileMobile.value.trim());
  localStorage.setItem('profile_closing_en', profileClosingEn.value.trim());
  localStorage.setItem('profile_closing_ko', profileClosingKo.value.trim());
}

function updateHeaderSubtitle() {
  const profile = getProfile();
  if (profile.name && profile.company) {
    headerSubtitle.textContent = `${profile.company} — ${profile.name}`;
  } else if (profile.name) {
    headerSubtitle.textContent = profile.name;
  } else {
    headerSubtitle.textContent = 'Set up your profile in Settings';
  }
}

// ======================== Settings Persistence ========================
function loadSettings() {
  const key = localStorage.getItem('anthropic_api_key');
  if (key) apiKeyInput.value = key;

  // Profile fields
  const profile = getProfile();
  profileName.value = profile.name;
  profileRole.value = profile.role;
  profileCompany.value = profile.company;
  profileEmail.value = profile.email;
  profileMobile.value = profile.mobile;
  profileClosingEn.value = profile.closingEn;
  profileClosingKo.value = profile.closingKo;

  // Options
  const lang = localStorage.getItem('language_mode');
  if (lang) languageMode.value = lang;

  const tone = localStorage.getItem('tone');
  if (tone) toneSelect.value = tone;

  const length = localStorage.getItem('reply_length');
  if (length) lengthSelect.value = length;

  const sig = localStorage.getItem('include_signature');
  if (sig !== null) includeSignature.checked = sig === 'true';

  updateHeaderSubtitle();
}

function saveAllSettings() {
  // API Key
  const key = apiKeyInput.value.trim();
  if (key) {
    localStorage.setItem('anthropic_api_key', key);
  }

  // Profile
  saveProfile();

  // Options
  localStorage.setItem('language_mode', languageMode.value);
  localStorage.setItem('tone', toneSelect.value);
  localStorage.setItem('reply_length', lengthSelect.value);
  localStorage.setItem('include_signature', includeSignature.checked);

  updateHeaderSubtitle();
  showToast('Settings saved!');
}

// ======================== Language Detection ========================
function detectLanguage(text) {
  const koreanChars = (text.match(/[\uAC00-\uD7A3]/g) || []).length;
  const totalChars = text.replace(/\s/g, '').length;
  if (totalChars === 0) return 'en';
  return koreanChars / totalChars > 0.15 ? 'ko' : 'en';
}

// ======================== Prompt Builder ========================
function buildPrompt(email, sender, subject) {
  const langMode = languageMode.value;
  const tone = toneSelect.value;
  const length = lengthSelect.value;
  const withSignature = includeSignature.checked;
  const profile = getProfile();
  const firstName = (profile.name || '').split(' ')[0] || 'User';
  const closingEn = profile.closingEn || `Kind regards, ${firstName}`;
  const closingKo = profile.closingKo || `감사합니다. ${profile.name || firstName} 드림.`;

  let langInstruction = '';
  if (langMode === 'en') {
    langInstruction = '\n\nIMPORTANT: Reply ONLY in English regardless of the received email language.';
  } else if (langMode === 'ko') {
    langInstruction = '\n\nIMPORTANT: Reply ONLY in Korean regardless of the received email language.';
  }

  let toneInstruction = '';
  if (tone === 'casual') {
    toneInstruction = '\n\nTone: Keep it casual and friendly, less formal than usual.';
  } else if (tone === 'formal') {
    toneInstruction = '\n\nTone: Be more formal and polite than usual.';
  }

  let lengthInstruction = '';
  if (length === 'short') {
    lengthInstruction = '\n\nLength: Keep the reply very short — 1–2 sentences max.';
  } else if (length === 'long') {
    lengthInstruction = '\n\nLength: Provide a detailed, thorough reply with full explanations.';
  }

  let signatureInstruction = '';
  if (!withSignature) {
    signatureInstruction = `\n\nDo NOT include the signature block. End with just "${closingEn}" or "${closingKo}".`;
  }

  const userMessage = `
Now write a reply to this email:

${sender ? `From: ${sender}` : ''}
${subject ? `Subject: ${subject}` : ''}

${email}
${langInstruction}${toneInstruction}${lengthInstruction}${signatureInstruction}

Write ONLY the reply email body. Do not include "Subject:" line or any metadata. Start directly with the greeting.`.trim();

  return userMessage;
}

// ======================== API Call ========================
async function callClaudeAPI(userMessage) {
  const apiKey = localStorage.getItem('anthropic_api_key');
  if (!apiKey) {
    throw new Error('API key not set. Click the settings icon to add your Anthropic API key.');
  }

  const profile = getProfile();
  const systemPrompt = buildSystemPrompt(profile);

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userMessage },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    if (response.status === 401) {
      throw new Error('Invalid API key. Please check your key in Settings.');
    }
    throw new Error(err.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  return data.content[0].text;
}

// ======================== UI Actions ========================
function setLoading(loading) {
  generateBtn.disabled = loading;
  regenerateBtn.disabled = loading;
  generateBtn.querySelector('.btn-text').classList.toggle('hidden', loading);
  generateBtn.querySelector('.btn-loading').classList.toggle('hidden', !loading);
}

function showToast(message) {
  copyToast.textContent = message;
  copyToast.classList.remove('hidden');
  copyToast.classList.add('show');
  setTimeout(() => {
    copyToast.classList.remove('show');
    setTimeout(() => copyToast.classList.add('hidden'), 250);
  }, 2000);
}

function showError(message) {
  errorMessage.textContent = message;
  errorBanner.classList.remove('hidden');
  errorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideError() {
  errorBanner.classList.add('hidden');
}

async function generateReply() {
  hideError();

  const email = receivedEmail.value.trim();
  if (!email) {
    showError('Please paste the received email before generating a reply.');
    receivedEmail.focus();
    return;
  }

  const apiKey = localStorage.getItem('anthropic_api_key');
  if (!apiKey) {
    showError('API key not set. Click the ⚙ settings icon above to add your Anthropic API key.');
    settingsPanel.classList.remove('hidden');
    apiKeyInput.focus();
    return;
  }

  const profile = getProfile();
  if (!profile.name) {
    showError('Please set up your profile in Settings first (at minimum, your name).');
    settingsPanel.classList.remove('hidden');
    profileName.focus();
    return;
  }

  const prompt = buildPrompt(email, senderName.value.trim(), emailSubject.value.trim());

  setLoading(true);
  try {
    const reply = await callClaudeAPI(prompt);
    generatedReply.value = reply;
    outputSection.classList.remove('hidden');
    generatedReply.focus();
  } catch (err) {
    showError(err.message);
  } finally {
    setLoading(false);
  }
}

// ======================== Event Listeners ========================
settingsToggle.addEventListener('click', () => {
  settingsPanel.classList.toggle('hidden');
});

toggleKeyVisibility.addEventListener('click', () => {
  apiKeyInput.type = apiKeyInput.type === 'password' ? 'text' : 'password';
});

saveSettingsBtn.addEventListener('click', saveAllSettings);

errorDismiss.addEventListener('click', hideError);

generateBtn.addEventListener('click', generateReply);

clearBtn.addEventListener('click', () => {
  senderName.value = '';
  emailSubject.value = '';
  receivedEmail.value = '';
  generatedReply.value = '';
  outputSection.classList.add('hidden');
  hideError();
  receivedEmail.focus();
});

copyBtn.addEventListener('click', async () => {
  const text = generatedReply.value;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!');
  } catch {
    generatedReply.select();
    document.execCommand('copy');
    showToast('Copied!');
  }
});

regenerateBtn.addEventListener('click', generateReply);

// Ctrl+Enter to generate
receivedEmail.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    generateReply();
  }
});

// ======================== Init ========================
loadSettings();

// Register Service Worker (PWA)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
