import UserModel from '../models/user';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default class UserService {
  async register(payload: { email: string; password: string; name?: string }) {
    const existing = await UserModel.findOne({ email: payload.email }).lean();
    if (existing) throw new Error('Email already exists');
    const hash = await bcrypt.hash(payload.password, 10);
    const created = await UserModel.create({ email: payload.email, password: hash, name: payload.name });
    const user = { id: created._id, email: created.email, name: created.name };
    const secret = process.env.JWT_SECRET || 'dev_change_me';
    const token = jwt.sign({ id: String(created._id), email: created.email }, secret, { expiresIn: '7d' });
    return { user, token };
  }

  async login(email: string, password: string) {
    const userRec = await UserModel.findOne({ email }).lean();
    if (!userRec) return null;
    const ok = await bcrypt.compare(password, userRec.password);
    if (!ok) return null;
    const user = { id: userRec._id, email: userRec.email, name: userRec.name };
    const secret = process.env.JWT_SECRET || 'dev_change_me';
    const token = jwt.sign({ id: String(userRec._id), email: userRec.email }, secret, { expiresIn: '7d' });
    return { user, token };
  }

  async update(id: string, payload: { email?: string; password?: string; name?: string }) {
    const updates: any = {};
    if (payload.email) updates.email = payload.email;
    if (payload.name) updates.name = payload.name;
    if (payload.password) updates.password = await bcrypt.hash(payload.password, 10);

    const updated = await UserModel.findByIdAndUpdate(id, updates, { new: true }).lean();
    if (!updated) throw new Error('Not found');
    return { id: updated._id, email: updated.email, name: updated.name };
  }

  async delete(id: string) {
    const removed = await UserModel.findByIdAndDelete(id);
    return !!removed;
  }

  async list() {
    const users = await UserModel.find().lean();
    return users.map((u: any) => ({ id: u._id, email: u.email, name: u.name }));
  }

  async getById(id: string) {
    const u = await UserModel.findById(id).lean();
    if (!u) return null;
    return { id: u._id, email: u.email, name: u.name };
  }
}
