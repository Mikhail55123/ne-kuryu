/* Text and content adjustments for the independent «Не курю» edition. */
Object.assign(STRINGS.ru, {
  e_buddy_d: 'Укажи человека, которому доверяешь. Приложение предложит связаться с ним, когда захочется закурить.',
  e_buddy_ph: 'Например: друг или близкий человек',
  l_why: 'Поддержка без осуждения',
  se_about: 'О приложении',
  m_about: 'О приложении',
  m_about_d: 'Как устроено «Не курю»',
  about_story: '«Не курю» помогает отслеживать время без сигарет, экономию и свой прогресс. Данные хранятся на этом устройстве.\n\nПриложение создано на основе открытого проекта Azat, автор — Рафаэль Маликян. Спасибо автору и участникам проекта.',
  install_tip: 'Добавь «Не курю» на главный экран телефона для быстрого доступа.'
});
Object.assign(STRINGS.en, {
  e_buddy_d: 'Choose someone you trust. The app can suggest contacting them when a craving strikes.',
  e_buddy_ph: 'For example: a friend or someone close',
  l_why: 'Support without judgment',
  se_about: 'About the app',
  m_about: 'About the app',
  m_about_d: 'How No Smoking works',
  about_story: 'No Smoking helps you track smoke-free time, savings and progress. Your data stays on this device.\n\nThis app is based on the open-source Azat project by Raphael Malikian. Thanks to its author and contributors.',
  install_tip: 'Add No Smoking to your home screen for quick access.'
});
Object.assign(EXTRA.ru, { ararat_title:'Твой путь к свободе', ararat_sub:'С каждым днём без сигарет воздух становится чище.', ararat_done:'Чистое небо — ещё один повод гордиться собой.', se_import_fail:'Не удалось прочитать файл с данными.' });
Object.assign(EXTRA.en, { ararat_title:'Your path to freedom', ararat_sub:'The air clears with each smoke-free day.', ararat_done:'Clear skies — another reason to be proud.', se_import_fail:'Could not read this data file.' });
STRINGS.ru.tips = STRINGS.ru.tips.map(s => s.includes('Арарат') ? 'Каждый день без сигарет — шаг вперёд.' : s.replaceAll('Azat', '«Не курю»'));
STRINGS.en.tips = STRINGS.en.tips.map(s => s.includes('Ararat') ? 'Every smoke-free day is a step forward.' : s.replaceAll('Azat', 'No Smoking'));
const hundredDays = TROPHIES.find(t => t.id === 'ararat');
if (hundredDays) { hundredDays.name.ru='100 дней'; hundredDays.name.en='100 days'; hundredDays.desc.ru='Сто дней без сигарет.'; hundredDays.desc.en='One hundred smoke-free days.'; }
const countryArticle = LEARN.findIndex(item => item.id === 'armenia');
if (countryArticle !== -1) LEARN.splice(countryArticle, 1);
STRINGS.ru.notifs = STRINGS.ru.notifs.map(s => s.includes('Арарат') ? 'Ты делаешь важный шаг. Продолжай в своём темпе.' : s.replaceAll('Azat', '«Не курю»'));
STRINGS.en.notifs = STRINGS.en.notifs.map(s => s.includes('Ararat') ? 'You are taking an important step. Continue at your own pace.' : s.replaceAll('Azat', 'No Smoking'));
const oldLearnText = LEARN.find(item => item.body.ru.includes('Именно это делают напоминания Azat'));
if (oldLearnText) {
  oldLearnText.body.ru = 'В обзоре исследований изучалась поддержка при отказе от курения с помощью текстовых сообщений. Результаты относятся к изученным программам; напоминания этого приложения отдельно не исследовались.';
  oldLearnText.body.en = 'A review studied text-message support for quitting smoking. Its findings concern the programs studied; reminders in this app have not been studied separately.';
}
