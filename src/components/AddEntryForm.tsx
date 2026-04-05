import { useState } from 'react';
import Select from 'react-select';
import type { Entry } from '../types';

type Category = {
  value: string;
  label: string;
};

const categories: Category[] = [
  { value: 'Housing', label: 'Housing' },
  { value: 'Utilities', label: 'Utilities' },
  { value: 'Groceries', label: 'Groceries' },
  { value: 'Transportation', label: 'Transportation' },
  { value: 'Insurance', label: 'Insurance' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'Education', label: 'Education' },
  { value: 'Food & Drinks', label: 'Food & Drinks' },
  { value: 'Shopping', label: 'Shopping' },
  { value: 'Entertainment', label: 'Entertainment' },
  { value: 'Gifts & Donations', label: 'Gifts & Donations' },
  { value: 'Other', label: 'Other' },
];

const today = new Date().toLocaleDateString('en-CA'); // Format: YYYY-MM-DD

export default function AddEntryForm({
  onAdd,
}: {
  onAdd: (entry: Entry) => void;
}) {
  const [date, setDate] = useState(today);
  const [item, setItem] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<Category | null>(null);

  function handleClear() {
    setDate(today);
    setItem('');
    setPrice('');
    setCategory(null);
  }

  function handleAdd() {
    if (!date || !item || !price || !category) return;
    onAdd({ date, item, price, category: category.value });
    handleClear();
  }

  return (
    <div className='p-6 text-start rounded-sm border border-(--border) '>
      <h2>Add Entry</h2>
      <div className='flex justify-between mt-4'>
        <label className='flex flex-col gap-1.5 text-(--text) text-xs font-semibold uppercase'>
          Date
          <input
            className='w-35 h-[38px] px-[8px] py-[2px] rounded-sm border border-(--border) text-(--text-h) bg-(--bg) focus:border-transparent focus:outline-none focus:ring-2 focus:ring-(--accent)'
            type='date'
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label className='flex flex-col gap-1.5 text-(--text) text-xs font-semibold uppercase'>
          Name of Good or Service
          <input
            className='w-55 h-[38px] px-[8px] py-[2px] rounded-sm border border-(--border) text-(--text-h) bg-(--bg) focus:border-transparent focus:outline-none focus:ring-2 focus:ring-(--accent)'
            type='text'
            placeholder='e.g. Panda Express'
            value={item}
            onChange={(e) => setItem(e.target.value)}
          />
        </label>
        <label className='flex flex-col gap-1.5 text-(--text) text-xs font-semibold uppercase'>
          Price ($)
          <input
            className='w-40 h-[38px] px-[8px] py-[2px] rounded-sm border border-(--border) text-(--text-h) bg-(--bg) focus:border-transparent focus:outline-none focus:ring-2 focus:ring-(--accent)'
            type='text'
            inputMode='decimal'
            placeholder='0.00'
            value={price}
            onChange={(e) => {
              const val = e.target.value;
              if (/^\d*\.?\d{0,2}$/.test(val)) setPrice(val);
            }}
            onBlur={() => {
              if (price) setPrice(parseFloat(price).toFixed(2));
            }}
          />
        </label>
        <label className='flex flex-col gap-1.5 text-(--text) text-xs font-semibold uppercase'>
          Category
          <Select
            className='w-55'
            isSearchable={false}
            components={{
              IndicatorSeparator: () => null,
            }}
            styles={{
              control: (base, state) => ({
                ...base,
                backgroundColor: 'var(--bg)',
                borderColor: state.isFocused ? 'transparent' : 'var(--border)',
                boxShadow: state.isFocused
                  ? '0 0 0 2px var(--accent)'
                  : base.boxShadow,
                '&:hover': { borderColor: 'var(--border)' },
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow)',
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? 'var(--accent)'
                  : state.isFocused
                    ? 'var(--accent-bg)'
                    : 'transparent',
                color: state.isSelected ? '#fff' : 'var(--text-h)',
                '&:active': { backgroundColor: 'var(--accent-bg)' },
              }),
              singleValue: (base) => ({
                ...base,
                color: 'var(--text-h)',
              }),
              placeholder: (base) => ({
                ...base,
                color: 'var(--text)',
              }),
            }}
            options={categories}
            value={category}
            onChange={(selectedOption) => setCategory(selectedOption)}
          />
        </label>
        <div className='flex items-end gap-2'>
          <button
            onClick={handleClear}
            disabled={date === today && !item && !price && !category}
            className='w-15 h-[38px] px-[8px] py-[2px] text-sm font-medium rounded-md border border-(--accent) text-(--accent) hover:opacity-70 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed'
          >
            Clear
          </button>
          <button
            onClick={handleAdd}
            disabled={!date || !item || !price || !category}
            className='w-15 h-[38px] px-[8px] py-[2px] text-sm font-medium rounded-md bg-(--accent) text-white hover:opacity-70 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed'
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
