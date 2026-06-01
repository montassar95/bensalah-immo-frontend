import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BienService } from '../../../../core/services/bien.service';
import { Bien } from '../../../../core/models/models';

@Component({
  selector: 'app-biens-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>

      <!-- Header -->
      <div class="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h5 class="fw-bold mb-0" style="color:#0b3d52;">Gestion des biens</h5>
          <p class="text-muted small mb-0">{{ biens.length }} bien(s)</p>
        </div>
        <button class="btn text-white fw-semibold"
                style="background:linear-gradient(135deg,#1a7fa0,#0b3d52);border-radius:8px;font-size:.8rem;"
                (click)="openForm()">
          + Ajouter un bien
        </button>
      </div>

      <!-- Loading -->
      <div *ngIf="loading" class="text-center py-5">
        <div class="spinner-border" style="color:#1a7fa0;"></div>
      </div>

      <!-- Table -->
      <div class="card border-0 shadow-sm" style="border-radius:12px;" *ngIf="!loading">
        <div class="table-responsive">
          <table class="table mb-0" style="font-size:.8rem;">
            <thead style="background:#f5ede0;">
              <tr>
                <th class="px-3 py-3 fw-semibold" style="color:#5a7a89;border:none;">Photo</th>
                <th class="py-3 fw-semibold" style="color:#5a7a89;border:none;">Bien</th>
                <th class="py-3 fw-semibold" style="color:#5a7a89;border:none;">Type</th>
                <th class="py-3 fw-semibold" style="color:#5a7a89;border:none;">Prix</th>
                <th class="py-3 fw-semibold" style="color:#5a7a89;border:none;">Statut</th>
                <th class="py-3 fw-semibold" style="color:#5a7a89;border:none;">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let b of biens" style="border-bottom:1px solid #f0e8d8;">

                <!-- Photo -->
                <td class="px-3 py-3">
                  <div style="position:relative;width:60px;">
                    <img *ngIf="b.images && b.images.length > 0"
                         [src]="b.images[0]" alt=""
                         style="width:60px;height:45px;object-fit:cover;border-radius:8px;">
                    <div *ngIf="!b.images || b.images.length === 0"
                         style="width:60px;height:45px;background:#f0e8d8;border-radius:8px;
                                display:flex;align-items:center;justify-content:center;font-size:1.2rem;">
                      🏠
                    </div>
                    <span *ngIf="b.images && b.images.length > 1"
                          style="position:absolute;bottom:-4px;right:-4px;background:#1a7fa0;
                                 color:#fff;font-size:.5rem;padding:1px 4px;border-radius:10px;">
                      +{{ b.images.length - 1 }}
                    </span>
                  </div>
                </td>

                <!-- Info -->
                <td class="py-3">
                  <div class="fw-semibold" style="color:#0c1f28;">{{ b.titre }}</div>
                  <div style="color:#5a7a89;font-size:.7rem;">📍 {{ b.zone }}</div>
                  <span *ngIf="b.featured" class="badge"
                        style="background:#e8a830;font-size:.52rem;color:#fff;">⭐ Featured</span>
                  <span *ngIf="b.piscine" class="badge ms-1"
                        style="background:#1a7fa0;font-size:.52rem;color:#fff;">🏊</span>
                </td>

                <!-- Type -->
                <td class="py-3">
                  <span class="badge" [style.background]="getTypeColor(b.typeLocation)"
                        style="font-size:.6rem;color:#fff;">
                    {{ b.typeLocation }}
                  </span>
                  <div style="color:#5a7a89;font-size:.68rem;margin-top:2px;">{{ b.typeBien }}</div>
                </td>

                <!-- Prix -->
                <td class="py-3">
                  <div class="fw-bold" style="color:#1a7fa0;">{{ b.prix }} TND</div>
                </td>

                <!-- Statut -->
                <td class="py-3">
                  <select class="form-select form-select-sm"
                          style="font-size:.72rem;width:130px;"
                          [value]="b.statut"
                          (change)="changeStatut(b, $any($event.target).value)">
                    <option value="DISPONIBLE">✅ Disponible</option>
                    <option value="RESERVE">📅 Réservé</option>
                    <option value="OCCUPE">🔒 Occupé</option>
                    <option value="INACTIF">⏸ Inactif</option>
                  </select>
                </td>

                <!-- Actions -->
                <td class="py-3">
                  <div class="d-flex gap-1 flex-wrap">
                    <button class="btn btn-sm"
                            style="background:#e8f4f9;color:#1a7fa0;font-size:.7rem;"
                            (click)="editBien(b)">
                      ✏️ Modifier
                    </button>
                    <button class="btn btn-sm"
                            style="background:#e8f4f9;color:#1a7fa0;font-size:.7rem;"
                            (click)="openImages(b)">
                      🖼 Photos
                    </button>
                    <button class="btn btn-sm"
                            style="background:#fde8e8;color:#c0392b;font-size:.7rem;"
                            (click)="deleteBien(b.id)">
                      🗑
                    </button>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ══ MODAL FORMULAIRE ══ -->
      <div *ngIf="showForm"
           class="position-fixed top-0 start-0 w-100 h-100"
           style="background:rgba(0,0,0,.5);z-index:9999;
                  overflow-y:auto;display:flex;align-items:flex-start;
                  justify-content:center;padding:2rem 1rem;">
        <div class="card border-0 w-100" style="max-width:700px;border-radius:16px;margin:auto;">

          <div class="card-header border-0 d-flex align-items-center justify-content-between p-4"
               style="background:linear-gradient(135deg,#0b3d52,#1a7fa0);border-radius:16px 16px 0 0;">
            <h6 class="mb-0 text-white fw-bold">
              {{ editMode ? '✏️ Modifier' : '+ Ajouter' }} un bien
            </h6>
            <button class="btn btn-sm text-white"
                    style="background:rgba(255,255,255,.15);"
                    (click)="closeForm()">✕</button>
          </div>

          <div class="card-body p-4">

            <div class="mb-3">
              <label class="form-label small fw-semibold">Titre *</label>
              <input type="text" class="form-control" [(ngModel)]="form.titre"
                     placeholder="Villa Oasis...">
            </div>

            <div class="mb-3">
              <label class="form-label small fw-semibold">Description</label>
              <textarea class="form-control" rows="3"
                        [(ngModel)]="form.description"
                        placeholder="Description..."></textarea>
            </div>

            <div class="row g-3 mb-3">
              <div class="col-6">
                <label class="form-label small fw-semibold">Type de bien *</label>
                <select class="form-select" [(ngModel)]="form.typeBien">
                  <option value="VILLA">Villa</option>
                  <option value="APPARTEMENT">Appartement</option>
                  <option value="DAR">Dar</option>
                  <option value="STUDIO">Studio</option>
                  <option value="LOCAL_COMMERCIAL">Local commercial</option>
                  <option value="GARAGE">Garage</option>
                  <option value="BUREAU">Bureau</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Type de location *</label>
                <select class="form-select" [(ngModel)]="form.typeLocation">
                  <option value="VACANCES">Vacances</option>
                  <option value="LONG_SEJOUR">Long séjour</option>
                  <option value="COMMERCIAL">Commercial</option>
                </select>
              </div>
            </div>

            <div class="row g-3 mb-3">
              <div class="col-6">
                <label class="form-label small fw-semibold">Zone</label>
                <select class="form-select" [(ngModel)]="form.zone">
                  <option value="Houmt Souk">Houmt Souk</option>
                  <option value="Midoun">Midoun</option>
                  <option value="Sidi Mahres">Sidi Mahres</option>
                  <option value="Aghir">Aghir</option>
                  <option value="Erriadh">Erriadh</option>
                </select>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold">Adresse</label>
                <input type="text" class="form-control" [(ngModel)]="form.adresse">
              </div>
            </div>

            <div class="row g-3 mb-3">
              <div class="col-4">
                <label class="form-label small fw-semibold">Prix (TND) *</label>
                <input type="number" class="form-control" [(ngModel)]="form.prix">
              </div>
              <div class="col-4">
                <label class="form-label small fw-semibold">Chambres</label>
                <input type="number" class="form-control" [(ngModel)]="form.chambres">
              </div>
              <div class="col-4">
                <label class="form-label small fw-semibold">Surface (m²)</label>
                <input type="number" class="form-control" [(ngModel)]="form.surface">
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label small fw-semibold">Équipements</label>
              <div class="d-flex flex-wrap gap-2">
                <div *ngFor="let eq of equipements" class="form-check form-check-inline">
                  <input class="form-check-input" type="checkbox"
                         [id]="eq.key" [(ngModel)]="form[eq.key]">
                  <label class="form-check-label small" [for]="eq.key">{{ eq.label }}</label>
                </div>
              </div>
            </div>

            <div class="mb-3">
              <div class="form-check">
                <input class="form-check-input" type="checkbox"
                       id="featured" [(ngModel)]="form.featured">
                <label class="form-check-label small fw-semibold" for="featured">
                  ⭐ Mettre en avant (Featured)
                </label>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label small fw-semibold">Liens YouTube (un par ligne)</label>
              <textarea class="form-control" rows="2"
                        [(ngModel)]="videoUrlsText"
                        placeholder="https://youtube.com/watch?v=..."></textarea>
            </div>

            <div class="mb-4">
              <label class="form-label small fw-semibold">
                Ajouter des photos
              </label>
              <input type="file" class="form-control" multiple accept="image/*"
                     (change)="onFilesSelected($event)">
              <div *ngIf="imagePreviews.length > 0" class="mt-2 d-flex flex-wrap gap-2">
                <div *ngFor="let p of imagePreviews; let i = index"
                     class="position-relative">
                  <img [src]="p"
                       style="width:80px;height:60px;object-fit:cover;border-radius:8px;
                              border:2px solid #e8f4f9;">
                  <button (click)="removeNewFile(i)"
                          style="position:absolute;top:-6px;right:-6px;
                                 width:18px;height:18px;border-radius:50%;
                                 background:#c0392b;color:#fff;border:none;
                                 font-size:.6rem;cursor:pointer;
                                 display:flex;align-items:center;justify-content:center;">
                    ×
                  </button>
                </div>
              </div>
            </div>

            <div class="d-flex gap-2 justify-content-end">
              <button class="btn" style="background:#f5ede0;color:#5a7a89;font-size:.8rem;"
                      (click)="closeForm()">Annuler</button>
              <button class="btn text-white fw-semibold"
                      style="background:linear-gradient(135deg,#1a7fa0,#0b3d52);font-size:.8rem;"
                      (click)="saveBien()" [disabled]="saving">
                <span *ngIf="saving" class="spinner-border spinner-border-sm me-2"></span>
                {{ saving ? 'Enregistrement...' : (editMode ? 'Modifier' : 'Ajouter') }}
              </button>
            </div>

          </div>
        </div>
      </div>

      <!-- ══ MODAL IMAGES ══ -->
      <div *ngIf="showImages && selectedBien"
           class="position-fixed top-0 start-0 w-100 h-100"
           style="background:rgba(0,0,0,.6);z-index:9999;
                  overflow-y:auto;display:flex;align-items:flex-start;
                  justify-content:center;padding:2rem 1rem;">
        <div class="card border-0 w-100" style="max-width:650px;border-radius:16px;margin:auto;">

          <div class="card-header border-0 d-flex align-items-center justify-content-between p-4"
               style="background:linear-gradient(135deg,#0b3d52,#1a7fa0);border-radius:16px 16px 0 0;">
            <h6 class="mb-0 text-white fw-bold">
              🖼 Photos — {{ selectedBien.titre }}
            </h6>
            <button class="btn btn-sm text-white"
                    style="background:rgba(255,255,255,.15);"
                    (click)="closeImages()">✕</button>
          </div>

          <div class="card-body p-4">

            <!-- Photos existantes -->
            <div class="mb-4">
              <label class="form-label small fw-semibold mb-3">
                Photos actuelles ({{ selectedBien.images.length || 0 }})
              </label>

              <div *ngIf="!selectedBien.images || selectedBien.images.length === 0"
                   class="text-center py-3 text-muted">
                <span style="font-size:2rem;">🏠</span>
                <p class="small">Aucune photo</p>
              </div>

              <div class="d-flex flex-wrap gap-2">
                <div *ngFor="let img of selectedBien.images; let i = index"
                     class="position-relative"
                     style="border-radius:10px;overflow:hidden;">
                  <img [src]="img" alt=""
                       style="width:120px;height:90px;object-fit:cover;display:block;">
                  <!-- Overlay au hover -->
                  <div style="position:absolute;inset:0;background:rgba(0,0,0,.0);
                              transition:background .2s;display:flex;
                              align-items:center;justify-content:center;"
                       class="img-overlay">
                    <button (click)="deleteExistingImage(img)"
                            [disabled]="deletingImg === img"
                            style="background:#c0392b;color:#fff;border:none;
                                   padding:.3rem .7rem;border-radius:6px;
                                   font-size:.68rem;font-weight:700;cursor:pointer;
                                   opacity:0;transition:opacity .2s;"
                            class="del-img-btn">
                      {{ deletingImg === img ? '...' : '🗑 Supprimer' }}
                    </button>
                  </div>
                  <!-- Badge principal -->
                  <span *ngIf="i === 0"
                        style="position:absolute;bottom:4px;left:4px;
                               background:#1a7fa0;color:#fff;
                               font-size:.5rem;padding:2px 5px;border-radius:6px;">
                    Principal
                  </span>
                </div>
              </div>
            </div>

            <!-- Ajouter nouvelles photos -->
            <div class="border-top pt-3">
              <label class="form-label small fw-semibold">Ajouter de nouvelles photos</label>
              <input type="file" class="form-control mb-2"
                     multiple accept="image/*"
                     (change)="onAddImages($event)">

              <div *ngIf="addPreviews.length > 0" class="d-flex flex-wrap gap-2 mb-3">
                <div *ngFor="let p of addPreviews; let i = index" class="position-relative">
                  <img [src]="p"
                       style="width:80px;height:60px;object-fit:cover;
                              border-radius:8px;border:2px solid #5bc8e8;">
                  <button (click)="removeAddFile(i)"
                          style="position:absolute;top:-6px;right:-6px;
                                 width:18px;height:18px;border-radius:50%;
                                 background:#c0392b;color:#fff;border:none;
                                 font-size:.6rem;cursor:pointer;
                                 display:flex;align-items:center;justify-content:center;">
                    ×
                  </button>
                </div>
              </div>

              <button *ngIf="addFiles.length > 0"
                      class="btn text-white fw-semibold w-100"
                      style="background:linear-gradient(135deg,#1a7fa0,#0b3d52);"
                      (click)="uploadNewImages()" [disabled]="uploading">
                <span *ngIf="uploading" class="spinner-border spinner-border-sm me-2"></span>
                {{ uploading ? 'Upload...' : '⬆️ Envoyer ' + addFiles.length + ' photo(s)' }}
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>

    <style>
      .img-overlay:hover { background: rgba(0,0,0,.45) !important; }
      .img-overlay:hover .del-img-btn { opacity: 1 !important; }
    </style>
  `,
  styles: []
})
export class BiensAdmin implements OnInit {

  biens: Bien[] = [];
  loading = false;
  showForm = false;
  showImages = false;
  editMode = false;
  saving = false;
  uploading = false;
  deletingImg = '';
  selectedBien: Bien | null = null;
  editId: number | null = null;

  selectedFiles: File[] = [];
  imagePreviews: string[] = [];
  addFiles: File[] = [];
  addPreviews: string[] = [];
  videoUrlsText = '';

  form: any = this.emptyForm();

  equipements = [
    { key: 'piscine',       label: '🏊 Piscine' },
    { key: 'vueMer',        label: '🌊 Vue mer' },
    { key: 'wifi',          label: '📡 WiFi' },
    { key: 'parking',       label: '🅿 Parking' },
    { key: 'climatisation', label: '❄️ Clim' },
    { key: 'jardin',        label: '🌿 Jardin' },
    { key: 'animaux',       label: '🐾 Animaux' },
    { key: 'meuble',        label: '🛋 Meublé' },
  ];

  constructor(
    private bienService: BienService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void { this.loadBiens(); }

  loadBiens(): void {
    this.loading = true;
    this.bienService.getAll().subscribe({
      next: b => { this.biens = b; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; }
    });
  }

  // ══ STATUT ══
  changeStatut(b: Bien, statut: string): void {
    this.bienService.updateStatut(b.id, statut).subscribe({
      next: () => { b.statut = statut as any; this.cdr.detectChanges(); }
    });
  }

  // ══ FORM ══
  openForm(): void {
    this.form = this.emptyForm();
    this.editMode = false;
    this.editId = null;
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.videoUrlsText = '';
    this.showForm = true;
  }

  editBien(b: Bien): void {
    this.form = {
      titre: b.titre, description: b.description,
      typeBien: b.typeBien, typeLocation: b.typeLocation,
      zone: b.zone, adresse: b.adresse,
      prix: b.prix, chambres: b.chambres,
      sallesDeBain: b.sallesDeBain, surface: b.surface,
      piscine: b.piscine, vueMer: b.vueMer, wifi: b.wifi,
      parking: b.parking, climatisation: b.climatisation,
      jardin: b.jardin, animaux: b.animaux,
      meuble: b.meuble, featured: b.featured,
    };
    this.videoUrlsText = (b.videoUrls || []).join('\n');
    this.editMode = true;
    this.editId = b.id;
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.showForm = true;
  }

  closeForm(): void { this.showForm = false; }

  onFilesSelected(event: any): void {
    const files: File[] = Array.from(event.target.files);
    this.selectedFiles = [...this.selectedFiles, ...files];
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreviews.push(e.target.result);
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(f);
    });
  }

  removeNewFile(i: number): void {
    this.selectedFiles.splice(i, 1);
    this.imagePreviews.splice(i, 1);
  }

  saveBien(): void {
    if (!this.form.titre || !this.form.prix) return;
    this.saving = true;

    const bienData = {
      ...this.form,
      videoUrls: this.videoUrlsText
        .split('\n').map((v: string) => v.trim()).filter((v: string) => v)
    };

    const formData = new FormData();
    formData.append('bien', new Blob([JSON.stringify(bienData)], { type: 'application/json' }));
    this.selectedFiles.forEach(f => formData.append('images', f));

    const req = this.editMode && this.editId
      ? this.bienService.update(this.editId, formData)
      : this.bienService.create(formData);

    req.subscribe({
      next: () => {
        this.saving = false;
        this.showForm = false;
        this.selectedFiles = [];
        this.imagePreviews = [];
        this.loadBiens();
      },
      error: () => { this.saving = false; }
    });
  }

  // ══ IMAGES ══
  openImages(b: Bien): void {
    this.selectedBien = { ...b };
    this.addFiles = [];
    this.addPreviews = [];
    this.showImages = true;
  }

  closeImages(): void {
    this.showImages = false;
    this.selectedBien = null;
    this.addFiles = [];
    this.addPreviews = [];
  }

  deleteExistingImage(imageUrl: string): void {
    if (!this.selectedBien) return;
    if (!confirm('Supprimer cette photo ?')) return;
    this.deletingImg = imageUrl;

    this.bienService.deleteImage(this.selectedBien.id, imageUrl).subscribe({
      next: updated => {
        this.selectedBien = updated;
        this.deletingImg = '';
        this.loadBiens();
        this.cdr.detectChanges();
      },
      error: () => { this.deletingImg = ''; }
    });
  }

  onAddImages(event: any): void {
    const files: File[] = Array.from(event.target.files);
    this.addFiles = [...this.addFiles, ...files];
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.addPreviews.push(e.target.result);
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(f);
    });
  }

  removeAddFile(i: number): void {
    this.addFiles.splice(i, 1);
    this.addPreviews.splice(i, 1);
  }

  uploadNewImages(): void {
    if (!this.selectedBien || this.addFiles.length === 0) return;
    this.uploading = true;

    const formData = new FormData();
    const bienData = {
      titre: this.selectedBien.titre,
      description: this.selectedBien.description,
      typeBien: this.selectedBien.typeBien,
      typeLocation: this.selectedBien.typeLocation,
      zone: this.selectedBien.zone,
      adresse: this.selectedBien.adresse,
      prix: this.selectedBien.prix,
      chambres: this.selectedBien.chambres,
      sallesDeBain: this.selectedBien.sallesDeBain,
      surface: this.selectedBien.surface,
      piscine: this.selectedBien.piscine,
      vueMer: this.selectedBien.vueMer,
      wifi: this.selectedBien.wifi,
      parking: this.selectedBien.parking,
      climatisation: this.selectedBien.climatisation,
      jardin: this.selectedBien.jardin,
      animaux: this.selectedBien.animaux,
      meuble: this.selectedBien.meuble,
      featured: this.selectedBien.featured,
      videoUrls: this.selectedBien.videoUrls || []
    };

    formData.append('bien', new Blob([JSON.stringify(bienData)], { type: 'application/json' }));
    this.addFiles.forEach(f => formData.append('images', f));

    this.bienService.update(this.selectedBien.id, formData).subscribe({
      next: updated => {
        this.selectedBien = updated;
        this.addFiles = [];
        this.addPreviews = [];
        this.uploading = false;
        this.loadBiens();
        this.cdr.detectChanges();
      },
      error: () => { this.uploading = false; }
    });
  }

  deleteBien(id: number): void {
    if (!confirm('Supprimer ce bien ?')) return;
    this.bienService.delete(id).subscribe(() => this.loadBiens());
  }

  emptyForm() {
    return {
      titre: '', description: '', typeBien: 'VILLA',
      typeLocation: 'VACANCES', zone: 'Houmt Souk',
      adresse: '', prix: null, chambres: null,
      sallesDeBain: null, surface: null,
      piscine: false, vueMer: false, wifi: false,
      parking: false, climatisation: false,
      jardin: false, animaux: false, meuble: false, featured: false
    };
  }

  getTypeColor(type: string): string {
    const c: Record<string,string> = {
      VACANCES: '#1a7fa0', LONG_SEJOUR: '#2d8a52', COMMERCIAL: '#7a4d8a'
    };
    return c[type] || '#5a7a89';
  }
}