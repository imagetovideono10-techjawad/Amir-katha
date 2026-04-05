import * as XLSX from 'xlsx';
import { Person, Expenditure } from '../store';
import { translations, Language } from '../translations';

export function exportToExcel(people: Person[], expenditures: Expenditure[], lang: Language) {
  const t = translations[lang];

  // Prepare People Data
  const peopleData = people.map(p => ({
    [t.name.replace(' *', '')]: p.name,
    [t.fatherName]: p.fatherName || '',
    [t.mobileNumber]: p.mobileNumber || '',
    [t.date]: p.date || '',
    [t.sakanPakistan]: p.sakanPakistan || '',
    [t.sakanIraq]: p.sakanIraq || '',
    [t.sixMonthAmount]: p.sixMonth,
    [t.twelveMonthAmount]: p.twelveMonth,
    [t.totalAmount]: p.sixMonth + p.twelveMonth,
    [t.dateAdded]: new Date(p.createdAt).toLocaleDateString(),
  }));

  // Prepare Expenditure Data
  const expenditureData = expenditures.map(e => ({
    [t.amount]: e.amount,
    [t.description]: e.description,
    [t.date]: e.date,
    [t.dateAdded]: new Date(e.createdAt).toLocaleDateString(),
  }));

  // Create Workbook
  const wb = XLSX.utils.book_new();

  // Add People Sheet
  const wsPeople = XLSX.utils.json_to_sheet(peopleData);
  XLSX.utils.book_append_sheet(wb, wsPeople, t.peopleRecords);

  // Add Expenditure Sheet
  const wsExpenditures = XLSX.utils.json_to_sheet(expenditureData);
  XLSX.utils.book_append_sheet(wb, wsExpenditures, t.expenditures);

  // Generate Excel file and trigger download
  XLSX.writeFile(wb, `Kathaa_Financial_Data_${new Date().toISOString().split('T')[0]}.xlsx`);
}
