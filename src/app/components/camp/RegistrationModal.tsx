'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      // Load Mailchimp scripts if not already loaded
      if (!document.getElementById('mc-validate-script')) {
        const script = document.createElement('script');
        script.id = 'mc-validate-script';
        script.src = '//s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js';
        script.type = 'text/javascript';
        document.body.appendChild(script);
      }
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div 
        ref={modalRef}
        className="relative w-full max-w-2xl overflow-hidden rounded-[24px] bg-white shadow-2xl transition-all duration-300 animate-in fade-in zoom-in slide-in-from-bottom-4 duration-500"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Đăng ký Camp</h3>
            <p className="text-sm text-slate-500">Vui lòng điền thông tin để chúng tôi hỗ trợ bạn tốt nhất.</p>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto px-6 py-8">
          <div id="mc_embed_shell">
            <style type="text/css">
              {`
                #mc_embed_signup{background:#fff; clear:left; font:14px Helvetica,Arial,sans-serif; width:100%;}
                #mc_embed_signup .mc-field-group { margin-bottom: 20px; }
                #mc_embed_signup label { display: block; margin-bottom: 8px; font-weight: 600; color: #334155; font-size: 14px; }
                #mc_embed_signup input[type=text], 
                #mc_embed_signup input[type=email] { 
                  width: 100%; 
                  padding: 12px 16px; 
                  border: 1px border-slate-200; 
                  border-radius: 12px; 
                  font-size: 15px;
                  transition: all 0.2s;
                  background: #f8fafc;
                }
                #mc_embed_signup input:focus {
                  outline: none;
                  border-color: #2C4ACE;
                  background: #fff;
                  box-shadow: 0 0 0 4px rgba(44,74,206,0.1);
                }
                #mc_embed_signup .button {
                  width: 100%;
                  padding: 14px;
                  background: linear-gradient(135deg, #2C4ACE, #162E97);
                  color: white;
                  border: none;
                  border-radius: 12px;
                  font-weight: 600;
                  font-size: 16px;
                  cursor: pointer;
                  transition: all 0.3s;
                  margin-top: 10px;
                  box-shadow: 0 10px 20px rgba(44,74,206,0.2);
                }
                #mc_embed_signup .button:hover {
                  transform: translateY(-2px);
                  box-shadow: 0 15px 30px rgba(44,74,206,0.3);
                }
                #mc_embed_signup .asterisk { color: #e11d48; margin-left: 4px; }
              `}
            </style>
            <div id="mc_embed_signup">
              <form action="https://gopeaks.us17.list-manage.com/subscribe/post?u=b3bd4e450b617056f94fc0bbc&amp;id=ea561425cc&amp;f_id=009081e2f0" method="post" id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form" className="validate" target="_blank">
                <div id="mc_embed_signup_scroll">
                  <div className="mc-field-group">
                    <label htmlFor="mce-LNAME">Họ và tên </label>
                    <input type="text" name="LNAME" className="text" id="mce-LNAME" defaultValue="" placeholder="Nguyễn Văn A" />
                  </div>
                  <div className="mc-field-group">
                    <label htmlFor="mce-PHONE">Số điện thoại <span className="asterisk">*</span></label>
                    <input type="text" name="PHONE" className="required" id="mce-PHONE" required defaultValue="" placeholder="090 123 4567" />
                  </div>
                  <div className="mc-field-group">
                    <label htmlFor="mce-EMAIL">Địa chỉ email <span className="asterisk">*</span></label>
                    <input type="email" name="EMAIL" className="required email" id="mce-EMAIL" required defaultValue="" placeholder="email@vi-du.com" />
                  </div>
                  <div className="mc-field-group">
                    <label htmlFor="mce-MMERGE5">Dịch vụ quan tâm </label>
                    <input type="text" name="MMERGE5" className="text" id="mce-MMERGE5" defaultValue="Training Camp" />
                  </div>
                  <div id="mce-responses" className="clear">
                    <div className="response" id="mce-error-response" style={{ display: 'none' }}></div>
                    <div className="response" id="mce-success-response" style={{ display: 'none' }}></div>
                  </div>
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-5000px' }}>
                    <input type="text" name="b_b3bd4e450b617056f94fc0bbc_ea561425cc" tabIndex={-1} defaultValue="" />
                  </div>
                  <div className="clear">
                    <input type="submit" name="subscribe" id="mc-embedded-subscribe" className="button" value="Gửi yêu cầu đăng ký" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
