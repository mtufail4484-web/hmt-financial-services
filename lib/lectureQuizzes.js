// A short quiz for each lecture of the computer course, by YouTube video id.
// Each entry: [question, right answer, three wrong answers, why].
// getLectureQuiz() moves the right answer to a different place in each question.
const QUIZZES = {
  // Computer basics
  cPpKY2oEd2s: [
    ["Which of these is an input device?", "Keyboard", ["Monitor", "Printer", "Speaker"], "A keyboard sends data into the computer. The other three give output."],
    ["Which of these is an output device?", "Printer", ["Mouse", "Scanner", "Microphone"], "A printer gives you the result on paper. The other three are input devices."],
    ["Which one is software?", "Microsoft Word", ["Hard disk", "Mouse", "RAM"], "Software is a program. Parts you can touch are hardware."],
    ["What is lost from RAM when the computer is switched off?", "Everything in it", ["Nothing", "Only pictures", "Only programs"], "RAM is temporary memory. Save your work to the disk to keep it."],
  ],
  // Word, Excel and PowerPoint basics
  FSQ1H1dcxYk: [
    ["Which program is best for writing an application or letter?", "MS Word", ["MS Excel", "MS PowerPoint", "Calculator"], "MS Word is made for documents."],
    ["Which program is best for tables with calculations?", "MS Excel", ["MS Word", "MS PowerPoint", "Paint"], "MS Excel is made for numbers and formulas."],
    ["What is one page of a PowerPoint file called?", "Slide", ["Sheet", "Cell", "Document"], "A presentation is made of slides."],
    ["Which shortcut saves your file?", "Ctrl + S", ["Ctrl + P", "Ctrl + C", "Ctrl + N"], "Ctrl + S saves. Ctrl + P prints, Ctrl + C copies and Ctrl + N opens a new file."],
  ],
  // CV design
  f4xVXgFSElo: [
    ["In which format is it safest to send a CV?", "PDF", ["Plain text", "A screenshot", "An Excel sheet"], "A PDF looks the same on every phone and computer."],
    ["Which of these must be on every CV?", "Your phone number and email", ["Your bank details", "Your favourite foods", "Your passwords"], "The employer must be able to contact you. Never put passwords or bank details on a CV."],
    ["In which order should work experience usually be written?", "Newest job first", ["Oldest job first", "Alphabetical order", "Any order"], "Employers want to see your latest work first."],
    ["What makes a CV easier to read?", "The same font and spacing everywhere", ["Many different fonts", "Very small text", "A bright picture behind the text"], "A clean and even layout looks professional."],
  ],
  // Student portal guide
  fJZSwxy_umk: [
    ["What do you need to sign in to the student portal?", "Your email and password", ["Your ID card number only", "Your father's name", "Your bank card"], "You choose the email and password when you make your account."],
    ["How much of a lecture must you watch before you can complete it?", "60%", ["10%", "30%", "100%"], "After 60% the button to complete the lecture opens."],
    ["Where should you watch the lecture so that your time is counted?", "In the student portal", ["In the YouTube app", "On Facebook", "On WhatsApp"], "The portal counts only the time you watch inside it."],
    ["You forgot your password. What should you do?", "Use “Forgot password?” on the sign in page", ["Make a second account", "Use a friend's account", "Leave the course"], "A reset link comes to your email and your progress stays safe."],
  ],
  // Excel attendance register with dashboard
  "0TrUhAE-Iao": [
    ["Which function counts how many cells contain “P” for present?", "COUNTIF", ["SUM", "AVERAGE", "MAX"], "COUNTIF counts the cells that match a condition, such as =COUNTIF(B2:AF2,\"P\")."],
    ["A student was present 20 days out of 25. What is the attendance?", "80%", ["75%", "85%", "20%"], "20 ÷ 25 = 0.80, which is 80%."],
    ["Which tool colours every “A” for absent red by itself?", "Conditional Formatting", ["Format Painter", "Merge & Center", "Wrap Text"], "Conditional Formatting changes the look of a cell by its value."],
    ["Which tool lets the user pick only P, A or L from a list?", "Data Validation", ["Sort", "Freeze Panes", "Text to Columns"], "Data Validation with a List makes a drop-down and stops wrong entries."],
  ],
  // Result sheet and result card
  Ia1hKML6oqk: [
    ["Which formula adds the marks in cells B2 to F2?", "=SUM(B2:F2)", ["=ADD(B2-F2)", "=TOTAL(B2:F2)", "=COUNT(B2:F2)"], "SUM adds a range. COUNT only tells how many numbers there are."],
    ["Which function shows “Pass” or “Fail” by the marks?", "IF", ["SUM", "ROUND", "TODAY"], "For example =IF(G2>=33,\"Pass\",\"Fail\")."],
    ["Which function brings a student's record when you type the roll number?", "VLOOKUP", ["COUNTIF", "AVERAGE", "LEN"], "VLOOKUP finds the roll number and returns a value from the same row."],
    ["A student got 440 marks out of 550. What is the percentage?", "80%", ["70%", "85%", "44%"], "440 ÷ 550 × 100 = 80."],
  ],
  // Salary sheet
  "3VFBepUNpM0": [
    ["Which is the correct way to find net salary?", "Basic pay + overtime − deductions", ["Basic pay − overtime", "Basic pay + deductions", "Overtime − advance"], "Extra earnings are added, and advances and other deductions are taken away."],
    ["An advance was already paid to a worker. What happens to it in the salary sheet?", "It is subtracted", ["It is added", "It is multiplied by 2", "It is ignored"], "The worker has already received that money."],
    ["In =B2*$H$1, what does $H$1 do when you copy the formula down?", "It stays on cell H1", ["It becomes H2", "It is deleted", "It turns into text"], "The $ signs lock the cell. This is called an absolute reference."],
    ["A worker earns Rs 200 per hour of overtime and did 6 hours. How much is the overtime?", "Rs 1,200", ["Rs 206", "Rs 800", "Rs 1,600"], "200 × 6 = 1,200."],
  ],
  // Excel Home tab
  "0Qoroiw804M": [
    ["Which shortcut opens Find in Excel?", "Ctrl + F", ["Ctrl + H", "Ctrl + B", "Ctrl + V"], "Ctrl + F finds. Ctrl + H opens Replace."],
    ["Which tool joins several cells into one and centres the text?", "Merge & Center", ["Wrap Text", "Format Painter", "AutoSum"], "It is often used for the heading above a table."],
    ["Which tool copies only the look of a cell to another cell?", "Format Painter", ["Paste", "Cut", "Clear"], "Format Painter copies colour, font and borders, not the data."],
    ["What does Wrap Text do?", "Shows long text on more lines in the same cell", ["Deletes extra text", "Joins two cells", "Hides the cell"], "The row becomes taller and all the text can be seen."],
  ],
  // Excel Insert tab
  HIYDIKtFubU: [
    ["Which Insert tool summarises a large table without writing formulas?", "PivotTable", ["WordArt", "Text Box", "Header & Footer"], "A PivotTable groups and totals your data in a few clicks."],
    ["Which chart best shows the parts of one whole?", "Pie chart", ["Line chart", "Scatter chart", "Stock chart"], "Each slice is a share of the total."],
    ["Which tool is made for an organisation chart or a process?", "SmartArt", ["Equation", "Symbol", "Slicer"], "SmartArt has ready designs for lists, steps and hierarchy."],
    ["Which chart is best to show change over months?", "Line chart", ["Pie chart", "Doughnut chart", "Radar chart"], "A line makes the rise and fall over time easy to see."],
  ],
  // Excel marks entry
  RV_mOiZ9F3w: [
    ["Which shortcut puts the same value in all selected cells?", "Ctrl + Enter", ["Shift + Enter", "Alt + Tab", "Ctrl + Z"], "Select the cells, type the value, then press Ctrl + Enter."],
    ["What is the small square at the corner of a selected cell called?", "Fill handle", ["Name box", "Scroll bar", "Formula bar"], "Drag it, or double-click it, to fill the cells below."],
    ["Which key moves you to the next cell on the right?", "Tab", ["Enter", "Esc", "Home"], "Tab moves right and Enter moves down."],
    ["How can you stop marks above 100 from being typed?", "Use Data Validation", ["Use Merge & Center", "Use Print Area", "Use WordArt"], "Data Validation can allow only whole numbers from 0 to 100."],
  ],
  // Student ID card guide
  "e2m-bQ1o8mc": [
    ["What is used to check an HMT student on the website?", "The roll number", ["The password", "The date of birth", "The phone's PIN"], "Anyone can enter the roll number on the verification page."],
    ["What happens when someone scans the QR code on the ID card?", "The student's verification page opens", ["A game opens", "Money is sent", "The card is deleted"], "The page shows that the student's record is real."],
    ["Your name is wrong on the card. Where do you correct it?", "In Edit Profile", ["In the YouTube app", "In the phone settings", "It can't be corrected"], "Change it in Edit Profile, then open the card again."],
    ["What should you never share with anyone?", "Your portal password", ["Your roll number", "Your course name", "Your city"], "The password opens your account. The academy will never ask for it."],
  ],
  // Excel Page Layout
  nIxRnzmPUy0: [
    ["Which option prints only the cells you choose?", "Print Area", ["Freeze Panes", "Themes", "Gridlines"], "Select the cells, then Page Layout > Print Area > Set Print Area."],
    ["A table is wide and does not fit. Which orientation helps?", "Landscape", ["Portrait", "Vertical", "Diagonal"], "Landscape turns the page sideways and gives more width."],
    ["Which option repeats the heading row on every printed page?", "Print Titles", ["Page Breaks", "Background", "Margins"], "Print Titles has “Rows to repeat at top”."],
    ["What does setting Width to 1 page in Scale to Fit do?", "Fits all columns on one page width", ["Prints one row", "Prints one copy", "Hides one column"], "Excel makes the print smaller until the columns fit."],
  ],
  // Excel Formula tab
  YdMOgAVxvGI: [
    ["With which sign does every Excel formula start?", "=", ["#", "@", "&"], "Without the = sign, Excel treats it as plain text."],
    ["Which function gives the largest number in a range?", "MAX", ["MIN", "COUNT", "SUM"], "MAX gives the largest number and MIN the smallest."],
    ["What does =COUNTA(A1:A10) count?", "Cells that are not empty", ["Only empty cells", "Only numbers", "Only the letter A"], "COUNT counts numbers only. COUNTA counts everything that is filled."],
    ["Which function shows today's date?", "TODAY", ["DATEVALUE", "DAY", "YEAR"], "=TODAY() updates by itself every day."],
  ],
  // Excel Data tab
  Hdcr0zwU72I: [
    ["Which tool shows only the rows you need and hides the rest?", "Filter", ["Sort", "Consolidate", "Flash Fill"], "The hidden rows are not deleted. Clear the filter to see them again."],
    ["Which tool puts names in order from A to Z?", "Sort", ["Filter", "Data Validation", "Remove Duplicates"], "Sort changes the order of the rows."],
    ["What does Flash Fill do?", "Fills a column by following your example", ["Deletes a column", "Colours a column", "Prints a column"], "Type one or two examples, then press Ctrl + E."],
    ["Which tool adds up data from several sheets into one?", "Consolidate", ["Text to Columns", "Filter", "Freeze Panes"], "Consolidate can sum the same table from different sheets."],
  ],
  // Translate a Word document
  og9oMSGDLw0: [
    ["In which tab of MS Word is the Translate button?", "Review", ["Insert", "Design", "Mailings"], "Open Review, then Translate."],
    ["You want to translate the whole file. Which option do you choose?", "Translate Document", ["Translate Selection", "Spelling & Grammar", "Word Count"], "Translate Selection works only on the text you selected."],
    ["What happens to your original file after Translate Document?", "It stays, and a new translated copy opens", ["It is deleted", "It is locked", "It is printed"], "The translation opens as a separate document."],
    ["What should you do before you send a translated letter?", "Read it and correct mistakes", ["Send it at once", "Delete the original", "Change the font to Symbol"], "Machine translation makes mistakes, mostly in names and formal words."],
  ],
  // Excel View and Review tabs
  GSdQRlchKTQ: [
    ["Which tool keeps the heading row in view while you scroll?", "Freeze Panes", ["Split Cells", "Zoom", "New Window"], "Use View > Freeze Panes > Freeze Top Row."],
    ["Which tool stops others from changing the cells of a sheet?", "Protect Sheet", ["Spelling", "Gridlines", "Page Layout view"], "It is in the Review tab and can have a password."],
    ["What is a comment used for?", "To write a note about a cell", ["To add numbers", "To print faster", "To change the font"], "The note does not change the value of the cell."],
    ["Which view shows where each printed page will end?", "Page Break Preview", ["Normal", "Full Screen", "Custom Views"], "The blue lines are the page edges, and you can drag them."],
  ],
  // PowerPoint 1: introduction
  XMGGQY0mz0g: [
    ["What is PowerPoint mainly used for?", "Making presentations", ["Editing videos only", "Keeping accounts", "Sending emails"], "You show your points on slides."],
    ["Which key starts the slide show from the first slide?", "F5", ["F1", "F2", "F12"], "Shift + F5 starts from the slide you are on."],
    ["Which shortcut adds a new slide?", "Ctrl + M", ["Ctrl + N", "Ctrl + S", "Ctrl + W"], "Ctrl + N makes a whole new presentation."],
    ["Which key ends the slide show?", "Esc", ["Tab", "Shift", "Delete"], "Esc takes you back to editing."],
  ],
  // PowerPoint 2: Insert tab
  m6acGGC3RIQ: [
    ["From which tab do you add a table or a picture to a slide?", "Insert", ["Design", "Transitions", "View"], "The Insert tab has tables, pictures, icons, shapes and WordArt."],
    ["What is WordArt?", "Text with ready-made decorative styles", ["A kind of table", "A spelling tool", "A slide size"], "It suits a short title, not long text."],
    ["How do you make a picture bigger without spoiling its shape?", "Drag a corner", ["Drag the top edge", "Drag the left edge", "Press Delete"], "A corner keeps the width and height in the right ratio."],
    ["Which Insert option adds a web link to text?", "Link", ["Icons", "Chart", "Header & Footer"], "The shortcut is Ctrl + K."],
  ],
  // PowerPoint 3: Draw, Design and Animation
  "V9XHduit-EM": [
    ["Which tab changes the theme and colours of all slides?", "Design", ["Draw", "Review", "View"], "Themes give every slide the same colours and fonts."],
    ["What is an animation?", "Movement of an object on a slide", ["The change from one slide to the next", "A slide's background", "A kind of chart"], "The change between two slides is called a transition."],
    ["Which tool copies an animation to another object?", "Animation Painter", ["Format Painter", "Eraser", "Slide Sorter"], "Select the animated object, click Animation Painter, then click the other object."],
    ["Which tab has pens for writing on a slide by hand?", "Draw", ["Home", "Transitions", "File"], "The Draw tab has pens, a highlighter and an eraser."],
  ],
  // PowerPoint 4: View and Review
  NNLYwUysHoI: [
    ["Which view shows all slides as small pictures to change their order?", "Slide Sorter", ["Notes Page", "Reading View", "Outline View"], "Drag a slide to its new place."],
    ["Where do you put a logo once so that it shows on all slides?", "Slide Master", ["Notes Page", "Slide Show", "Comments"], "A change in the Slide Master shows on every slide that uses it."],
    ["Which key checks spelling?", "F7", ["F5", "F2", "F10"], "The same key works in Word, Excel and PowerPoint."],
    ["Who can see your notes in Presenter View?", "Only the presenter", ["The whole audience", "Nobody", "Only the last row"], "The audience sees only the slide."],
  ],
  // MS Word 1: first class
  "8Zd4bCFTE_4": [
    ["What is the usual file type of a Word document?", ".docx", [".xlsx", ".pptx", ".jpg"], ".xlsx is Excel, .pptx is PowerPoint and .jpg is a picture."],
    ["Which shortcut undoes your last action?", "Ctrl + Z", ["Ctrl + Y", "Ctrl + X", "Ctrl + A"], "Ctrl + Y does it again."],
    ["Which shortcut selects the whole document?", "Ctrl + A", ["Ctrl + S", "Ctrl + D", "Ctrl + E"], "A stands for All."],
    ["What is the difference between Save and Save As?", "Save As can make a copy with a new name", ["Save As deletes the file", "Save prints the file", "There is no difference"], "Save updates the same file. Save As lets you choose a new name, place or type."],
  ],
  // MS Word 4: table of contents, borders and watermark
  "5SOGXf8KQr8": [
    ["What must headings have so that an automatic table of contents works?", "Heading styles", ["Red colour", "Capital letters", "A border"], "Word builds the table from Heading 1, Heading 2 and so on."],
    ["In which tab is Table of Contents?", "References", ["Home", "View", "Review"], "Open References, then Table of Contents."],
    ["You added new pages. How do you correct the page numbers in the table?", "Update Table", ["Type them by hand", "Delete the file", "Change the font"], "Right-click the table and choose Update Field, or click Update Table."],
    ["What is a watermark?", "Light text or a picture behind the page text", ["A page number", "A spelling mistake", "A kind of table"], "For example “CONFIDENTIAL”. It is in the Design tab."],
  ],
  // MS Word 3: Insert tab
  Zyf7I8SUJGE: [
    ["Which Insert option takes a picture of an open window on your screen?", "Screenshot", ["SmartArt", "Shapes", "Chart"], "Screen Clipping lets you take only a part of the screen."],
    ["Which key keeps a circle perfectly round while you draw it?", "Shift", ["Ctrl", "Alt", "Tab"], "Shift also keeps a square equal on all sides."],
    ["Which program opens to hold the numbers of a Word chart?", "Excel", ["Paint", "PowerPoint", "Notepad"], "Change the numbers in the small Excel sheet and the chart changes."],
    ["Where does header text appear?", "At the top of every page", ["Only on the last page", "In the middle of the page", "Only on the screen"], "The footer is the same at the bottom."],
  ],
  // MS Word 2: Home tab
  cGYPC3LrIYM: [
    ["Which shortcut makes text bold?", "Ctrl + B", ["Ctrl + I", "Ctrl + U", "Ctrl + P"], "Ctrl + I makes it italic and Ctrl + U underlines it."],
    ["Which alignment makes both edges of a paragraph straight?", "Justify", ["Left", "Center", "Right"], "The shortcut is Ctrl + J."],
    ["How do you write the 2 in H₂O correctly?", "Subscript", ["Superscript", "Strikethrough", "Bold"], "Subscript goes below the line. Superscript goes above it, as in x²."],
    ["Which shortcut opens Find and Replace?", "Ctrl + H", ["Ctrl + G", "Ctrl + L", "Ctrl + R"], "Replace All changes a word in the whole document at once."],
  ],
};

export function getLectureQuiz(videoId) {
  const quiz = Object.hasOwn(QUIZZES, videoId) ? QUIZZES[videoId] : null;
  if (!quiz) return null;

  return quiz.map(([question, right, wrong, why]) => {
    const answer = (question.length + right.length) % 4;
    return { question, options: [...wrong.slice(0, answer), right, ...wrong.slice(answer)], answer, why };
  });
}
