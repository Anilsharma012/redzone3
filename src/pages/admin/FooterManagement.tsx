import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { getFooterContact, updateFooterContact } from '@/lib/store';

export default function FooterManagement() {
  const [contact, setContact] = useState(getFooterContact());
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (field: 'email' | 'phone' | 'address', value: string) => {
    setContact({ ...contact, [field]: value });
  };

  const handleSave = async () => {
    if (!contact.email || !contact.phone || !contact.address) {
      toast.error('Please fill all fields');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      updateFooterContact(contact);
      toast.success('Footer contact details updated');
      setIsSaving(false);
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Footer Management</h1>
        <p className="text-muted-foreground mt-2">Update the contact information displayed in the footer</p>
      </div>

      {/* Settings Card */}
      <div className="bg-card border border-border rounded-lg p-8">
        <div className="max-w-2xl space-y-6">
          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={contact.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="info@hugelabz.com"
              className="mt-2 bg-secondary border-border h-12"
            />
            <p className="text-xs text-muted-foreground mt-1">Used for email links in the footer</p>
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={contact.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+92 300 1234567"
              className="mt-2 bg-secondary border-border h-12"
            />
            <p className="text-xs text-muted-foreground mt-1">Used for phone links in the footer</p>
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address" className="text-sm font-medium">Address</Label>
            <Input
              id="address"
              type="text"
              value={contact.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Lahore, Pakistan"
              className="mt-2 bg-secondary border-border h-12"
            />
            <p className="text-xs text-muted-foreground mt-1">Location displayed in the footer</p>
          </div>

          {/* Save Button */}
          <div className="pt-6">
            <Button 
              onClick={handleSave} 
              variant="hero" 
              size="lg"
              disabled={isSaving}
              className="w-full sm:w-auto"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="bg-card border border-border rounded-lg p-8">
        <h2 className="text-xl font-bold text-foreground mb-6">Preview</h2>
        <div className="bg-background rounded-lg p-6 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Email</p>
            <a href={`mailto:${contact.email}`} className="text-primary hover:underline">
              {contact.email}
            </a>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
            <a href={`tel:${contact.phone}`} className="text-primary hover:underline">
              {contact.phone}
            </a>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Address</p>
            <p className="text-foreground">{contact.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
