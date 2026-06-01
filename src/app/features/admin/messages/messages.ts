import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../../core/services/contact.service';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <div class="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h5 class="fw-bold mb-0" style="color:#0b3d52;">Messages</h5>
          <p class="text-muted small mb-0">
            {{ nonLus }} non lu(s) · {{ messages.length }} total
          </p>
        </div>
      </div>

      <div class="card border-0"
           style="border-radius:12px;
                  box-shadow:0 2px 12px rgba(12,31,40,.08);">
        <div class="card-body p-0">

          <div *ngIf="loading" class="text-center py-5">
            <div class="spinner-border" style="color:#1a7fa0;"></div>
          </div>

          <div *ngIf="!loading && messages.length === 0"
               class="text-center py-5 text-muted">
            <div style="font-size:2rem;">📩</div>
            <p class="small mt-2 mb-0">Aucun message</p>
          </div>

          <div *ngFor="let m of messages; let last = last"
               class="p-4 cursor-pointer"
               [style.background]="!m.lu ? '#f0f9ff' : 'transparent'"
               [style.border-bottom]="!last ? '1px solid #f0e8d8' : 'none'"
               (click)="markRead(m)">

            <div class="d-flex align-items-start
                        justify-content-between gap-3">
              <div class="d-flex align-items-start gap-3 flex-grow-1">

                <!-- Avatar -->
                <div class="rounded-circle d-flex align-items-center
                            justify-content-center fw-bold flex-shrink-0"
                     style="width:40px;height:40px;
                            background:#e8f4f9;
                            color:#1a7fa0;font-size:.8rem;">
                  {{ m.nom.charAt(0).toUpperCase() }}
                </div>

                <div class="flex-grow-1">
                  <div class="d-flex align-items-center gap-2 mb-1">
                    <span class="fw-semibold"
                          style="color:#0c1f28;font-size:.85rem;">
                      {{ m.nom }}
                    </span>
                    <span *ngIf="!m.lu"
                          class="badge"
                          style="background:#1a7fa0;
                                 font-size:.52rem;color:#fff;">
                      Nouveau
                    </span>
                  </div>

                  <div style="font-size:.72rem;color:#5a7a89;margin-bottom:.4rem;">
                    {{ m.email }}
                    <span *ngIf="m.telephone"> · {{ m.telephone }}</span>
                    <span *ngIf="m.pays"> · 🌍 {{ m.pays }}</span>
                  </div>

                  <div *ngIf="m.sujet"
                       class="fw-semibold mb-1"
                       style="font-size:.78rem;color:#0b3d52;">
                    {{ m.sujet }}
                  </div>

                  <div style="font-size:.78rem;color:#5a7a89;line-height:1.6;">
                    {{ m.message }}
                  </div>

                  <div style="font-size:.65rem;color:#9aacb4;margin-top:.5rem;">
                    {{ m.createdAt | date:'dd/MM/yyyy à HH:mm' }}
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div class="d-flex flex-column gap-2 flex-shrink-0">
                <a [href]="'mailto:' + m.email + '?subject=Re: ' + (m.sujet || '')"
                   class="btn btn-sm"
                   style="background:#e8f4f9;color:#1a7fa0;
                          font-size:.7rem;">
                  ✉️ Répondre
                </a>
                <a *ngIf="m.telephone"
                   [href]="'https://wa.me/' + m.telephone.replace(/\D/g,'') +
                           '?text=Bonjour ' + m.nom + ', Ben Salah Services'"
                   target="_blank"
                   class="btn btn-sm"
                   style="background:#25d366;color:#fff;font-size:.7rem;">
                  💬 WA
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class Messages implements OnInit {

  messages: any[] = [];
  loading = false;

  get nonLus(): number {
    return this.messages.filter(m => !m.lu).length;
  }

  constructor(
  private contactService: ContactService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadMessages();
  }

loadMessages(): void {
  this.loading = true;
  this.contactService.getAll().subscribe({
    next: m => {
      this.messages = m;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}

 markRead(m: any): void {
  if (m.lu) return;
  this.contactService.markAsRead(m.id).subscribe({
    next: () => {
      m.lu = true;
      this.cdr.detectChanges();
    }
  });
}
}