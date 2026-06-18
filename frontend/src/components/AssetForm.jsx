import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FormField } from './common/FormField';
import { Button } from './common/Button';
import * as policyService from '../services/policyService';

const CATEGORY_OPTIONS = [
  'Productivity',
  'Design',
  'Communication',
  'Infrastructure',
  'Security',
];

const initialFormState = {
  name: '',
  category: '',
  owningTeam: '',
  renewalDate: '',
  policyId: '',
};

export function AssetForm({ asset, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [policies, setPolicies] = useState([]);
  const [policiesLoading, setPoliciesLoading] = useState(false);

  useEffect(() => {
    if (asset) {
      setForm({
        name: asset.name || '',
        category: asset.category || '',
        owningTeam: asset.owningTeam || '',
        renewalDate: asset.renewalDate ? asset.renewalDate.slice(0, 10) : '',
        policyId: asset.policyId != null ? String(asset.policyId) : '',
      });
    } else {
      setForm(initialFormState);
    }
    setErrors({});
  }, [asset]);

  useEffect(() => {
    let cancelled = false;
    const fetchPolicies = async () => {
      setPoliciesLoading(true);
      try {
        const data = await policyService.getPolicies();
        if (!cancelled) {
          setPolicies(data);
        }
      } catch {
        if (!cancelled) {
          setPolicies([]);
        }
      } finally {
        if (!cancelled) {
          setPoliciesLoading(false);
        }
      }
    };
    fetchPolicies();
    return () => {
      cancelled = true;
    };
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.owningTeam.trim()) newErrors.owningTeam = 'Owning team is required';
    if (!form.renewalDate) newErrors.renewalDate = 'Renewal date is required';
    if (!form.policyId) newErrors.policyId = 'Policy is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      policyId: form.policyId ? Number(form.policyId) : null,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <FormField
        label="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
        required
        placeholder="Enter asset name"
        disabled={loading}
      />

      <FormField
        label="Category"
        name="category"
        error={errors.category}
        required
      >
        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
          disabled={loading}
          aria-required="true"
          aria-invalid={errors.category ? true : undefined}
          aria-describedby={errors.category ? 'category-error' : undefined}
          className={`w-full border rounded-lg px-3 py-2 text-sm text-neutral-900 transition-colors duration-150 focus:outline-none focus:ring-2 ${
            errors.category
              ? 'border-error focus:ring-error/30 focus:border-error'
              : 'border-neutral-300 focus:ring-primary-500/30 focus:border-primary-500'
          } ${loading ? 'bg-neutral-100 cursor-not-allowed' : 'bg-white'}`}
        >
          <option value="">Select category</option>
          {CATEGORY_OPTIONS.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        label="Owning Team"
        name="owningTeam"
        value={form.owningTeam}
        onChange={handleChange}
        error={errors.owningTeam}
        required
        placeholder="Enter owning team"
        disabled={loading}
      />

      <FormField
        label="Renewal Date"
        name="renewalDate"
        type="date"
        value={form.renewalDate}
        onChange={handleChange}
        error={errors.renewalDate}
        required
        disabled={loading}
      />

      <FormField
        label="Policy"
        name="policyId"
        error={errors.policyId}
        required
      >
        <select
          id="policyId"
          name="policyId"
          value={form.policyId}
          onChange={handleChange}
          disabled={loading || policiesLoading}
          aria-required="true"
          aria-invalid={errors.policyId ? true : undefined}
          aria-describedby={errors.policyId ? 'policyId-error' : undefined}
          className={`w-full border rounded-lg px-3 py-2 text-sm text-neutral-900 transition-colors duration-150 focus:outline-none focus:ring-2 ${
            errors.policyId
              ? 'border-error focus:ring-error/30 focus:border-error'
              : 'border-neutral-300 focus:ring-primary-500/30 focus:border-primary-500'
          } ${loading || policiesLoading ? 'bg-neutral-100 cursor-not-allowed' : 'bg-white'}`}
        >
          <option value="">
            {policiesLoading ? 'Loading policies...' : 'Select policy'}
          </option>
          {policies.map((p) => (
            <option key={p.id} value={String(p.id)}>
              {p.name}
            </option>
          ))}
        </select>
      </FormField>

      <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4">
        <Button variant="ghost" size="md" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          loading={loading}
          disabled={loading}
        >
          {asset ? 'Update Asset' : 'Create Asset'}
        </Button>
      </div>
    </form>
  );
}

AssetForm.propTypes = {
  asset: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
